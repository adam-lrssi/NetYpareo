from app import create_app, db
from models.user import User

app = create_app()

def initialize_database():
    with app.app_context():
        db.drop_all()
        db.create_all()

        print('Base de donnée réinitialise ')

        # Utilisateur test
        eleve = User(email='adam@gmail.com', role='Eleve')
        eleve.set_password('1234567')
        db.session.add(eleve)
        print(f'Eleve ajouter : {eleve}')

        # Professeur
        prof = User(email='prof@gmail.com', role='Professeur')
        prof.set_password('prof1234')
        db.session.add(prof)
        print(f'Ajouter : {prof}')

        # Pédagogie
        rp = User(email='rp@gmail.com', role='Pedagogie')
        rp.set_password('rp1234')
        db.session.add(rp)
        print(f'Ajouter : {rp}')

        db.session.commit()
        print('Utilisatuers test ajouter avec succes')

if __name__ == '__main__':
    initialize_database()