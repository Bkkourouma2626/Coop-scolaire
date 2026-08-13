from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import sqlite3
import os
from datetime import datetime
from functools import wraps

#============================   1 CREATION DE L'APPLICATION FLASK 
# static_folder='.' permet à Flask de servir index.html, css/, js/, images/
# directement, pour n'avoir qu'un seul service à déployer.
app = Flask(__name__, static_folder='.', static_url_path='')
CORS(app, origins="*", supports_credentials=False)

#============================   MOT DE PASSE ADMIN
# Idéalement ce mot de passe viendrait d'une variable d'environnement
# (os.environ) plutôt que d'être écrit en dur dans le code.
ADMIN_PASSWORD = os.environ.get("ADMIN_PASSWORD", "coop2026")

#============================   DECORATEUR DE PROTECTION DES ROUTES ADMIN
def admin_requis(fonction):
    @wraps(fonction)
    def wrapper(*args, **kwargs):
        mot_de_passe = request.headers.get("X-Admin-Password", "")
        if mot_de_passe != ADMIN_PASSWORD:
            return jsonify({"erreur": "Accès refusé - authentification admin requise"}), 401
        return fonction(*args, **kwargs)
    return wrapper

#============================   FONCTION DE CONNEXION À LA BD 
def get_db(): 
    conn = sqlite3.connect('BD_TP3.db')
    conn.row_factory = sqlite3.Row
    return conn

#============================   ROUTE POST/ADMIN/LOGIN
@app.route('/admin/login', methods=['POST'])
def admin_login():
    data = request.get_json(silent=True) or {}
    mot_de_passe = data.get('mot_de_passe', '')
    if mot_de_passe == ADMIN_PASSWORD:
        return jsonify({"succes": True}), 200
    return jsonify({"succes": False, "erreur": "Mot de passe incorrect"}), 401
#============================   ROUTE GET/PRODUITS
@app.route('/produits', methods=['GET'])
def get_produits():
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM produits")
    produits = cursor.fetchall()
    conn.close()
    liste = []
    for p in produits : 
        liste.append(dict(p))
        
    return jsonify(liste)

#============================   ROUTE POST/PRODUITS

@app.route('/produits', methods=['POST'])
@admin_requis
def add_produits(): 
    data = request.json
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("INSERT INTO produits (nom, prix) VALUES (?, ?)", (data['nom'], data['prix']))
    conn.commit()
    conn.close()
    return jsonify({"message" : "Produit ajouté"}), 201 
    
#============================   ROUTE DELETE/ SUPPRIMER
@app.route('/produits/<int:id>', methods=['DELETE'])
@admin_requis
def delete_produit(id):
    conn = get_db()
    cursor = conn.cursor()
    
    cursor.execute("DELETE FROM produits WHERE id=?", (id,))
    
    conn.commit()
    conn.close()
    
    return jsonify({"message": "Supprimé"}), 200
#============================   ROUTE POST/COMMANDE
@app.route('/commande', methods=['POST'])
def ajouter_commande():
    data = request.get_json()
    date = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("""INSERT INTO commandes (prenom, email, niveau, nb_articles, prix_moyen, sac, calculatrice,membre,code_promo, montant_promo, total, date)
                   VALUES (?,?,?,?,?,?,?,?,?,?,?,?)
                   """, (
                       data['prenom'],
                       data['email'],
                       data['niveau'],
                       data['nb_articles'],
                       data['prix_moyen'],
                       data['sac'],
                       data['calculatrice'],
                       data['membre'],
                       data['code_promo'],
                       data['montant_promo'],
                       data['total'],
                       date 
                   )) 
    
    conn.commit()
    conn.close()
    return jsonify({"succes": True}), 201
#============================   ROUTE GET/COMMANDES
@app.route('/commandes', methods=['GET'])
@admin_requis
def get_commandes() : 
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM commandes")
    commandes = cursor.fetchall()
    conn.close()
    liste = []
    for c in commandes : 
        liste.append(dict(c))
    return jsonify(liste)
#============================
            
#============================   ROUTES FRONTEND (SERVIES PAR FLASK)
@app.route('/')
def accueil():
    return send_from_directory('.', 'index.html')

@app.route('/html/<path:nom_fichier>')
def pages_html(nom_fichier):
    return send_from_directory('html', nom_fichier)

#============================   LANCER LE SERVEUR
if __name__ == '__main__' :
    port = int(os.environ.get("PORT", 5000))
    debug_mode = os.environ.get("FLASK_DEBUG", "true").lower() == "true"
    app.run(debug=debug_mode, host="0.0.0.0", port=port)