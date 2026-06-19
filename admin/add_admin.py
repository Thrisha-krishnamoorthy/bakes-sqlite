import mysql.connector
import bcrypt
from db_config import db_config

# New admin credentials
admin_email = "admin@bakesss.com"
admin_password = "Admin@123"
admin_name = "Admin User"

# Hash the password
salt = bcrypt.gensalt(rounds=12)
hashed_password = bcrypt.hashpw(admin_password.encode('utf-8'), salt)

# Connect to database
try:
    connection = mysql.connector.connect(**db_config)
    cursor = connection.cursor()
    
    # Insert new admin
    query = "INSERT INTO admins (name, email, password_hash) VALUES (%s, %s, %s)"
    values = (admin_name, admin_email, hashed_password.decode('utf-8'))
    
    cursor.execute(query, values)
    connection.commit()
    
    print("✅ Admin created successfully!")
    print(f"Email: {admin_email}")
    print(f"Password: {admin_password}")
    
    cursor.close()
    connection.close()
    
except mysql.connector.Error as err:
    print(f"❌ Error: {err}")
