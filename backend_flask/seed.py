import os
from app import app
from models import db, Usuario, Producto

def seed_database():
    with app.app_context():
        print('Eliminando tablas antiguas (CASCADE)...')
        db.session.execute(db.text('DROP SCHEMA public CASCADE; CREATE SCHEMA public;'))
        db.session.commit()
        
        print('Creando nuevas tablas...')
        db.create_all()
        print('Tablas creadas.')

        print('Creando usuario administrador...')
        admin = Usuario(nombre='Administrador', email='admin@tienda.com', rol='admin')
        admin.set_password('admin123')
        db.session.add(admin)

        print('Creando productos (libros)...')
        productos = [
            Producto(
                codigo='978-84-376-0494-7',
                titulo='Cien Años de Soledad',
                autor='Gabriel García Márquez',
                genero='Ficción',
                precio=59.90,
                stock=15,
                descripcion='Obra maestra de la literatura latinoamericana que narra la historia de la familia Buendía en Macondo.'
            ),
            Producto(
                codigo='978-84-204-8388-1',
                titulo='La Ciudad y los Perros',
                autor='Mario Vargas Llosa',
                genero='Literatura Clásica',
                precio=45.50,
                stock=10,
                descripcion='Novela ambientada en el Colegio Militar Leoncio Prado de Lima.'
            ),
            Producto(
                codigo='978-84-322-1926-7',
                titulo='Los gallinazos sin plumas',
                autor='Julio Ramón Ribeyro',
                genero='Literatura Clásica',
                precio=35.00,
                stock=20,
                descripcion='Uno de los cuentos más emblemáticos de la literatura peruana contemporánea.'
            ),
            Producto(
                codigo='978-607-32-2471-8',
                titulo='Física Universitaria',
                autor='Hugh D. Young',
                genero='Ciencias',
                precio=120.00,
                stock=5,
                descripcion='Texto clásico de física para ingeniería y ciencias.'
            )
        ]

        db.session.bulk_save_objects(productos)
        db.session.commit()
        
        print('Base de datos inicializada correctamente con productos y usuarios.')
        print('Usuario: admin@tienda.com | Password: admin123')

if __name__ == '__main__':
    seed_database()
