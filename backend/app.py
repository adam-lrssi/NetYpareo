import os 
import os
from flask import Flask, jsonify
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from dotenv import load_dotenv
from sqlalchemy.engine import create


# Charger le ficher .env 
load_dotenv()

# initialisation de la base de données
db = SQLAlchemy()

def create_app():
    app = Flask(__name__)

    # Configuration 
    app.config['SECRET_KEY'] = os.getenv('SECRET_KEY')
    app.config['SQLALCHEMY_DATABASE_URI'] = os.getenv('DATABASE_URL')
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False 

    # Initialisation des extensions avec l'application 
    db.init_app(app)
    # Configurer Flask-cors pour autoriser le frontend 
    CORS(app, ressources={r"/api/*": {"origins": "http://localhost:5173", "support_credentials": True}})


    # Blueprints
    from .routes import auth 
    app.register_blueprint(auth.bp, url_prefix='/api/auth')

    @app.route('/api/status', methods=['GET'])
    def get_status():
        return jsonify({'status': "ok", "message": "API Flask est opréartionnelle"})
    return app 


if __name__ == '__main__':
    app = create_app()
    app.run(debug=True)