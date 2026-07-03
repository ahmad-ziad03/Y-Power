import serial
import sqlite3
import time
from datetime import datetime

def setup_database():
    conn = sqlite3.connect('electricity_management.db', check_same_thread=False)
    cursor = conn.cursor()
    cursor.execute('''CREATE TABLE IF NOT EXISTS readings (
                        id INTEGER PRIMARY KEY AUTOINCREMENT,
                        current FLOAT,
                        timestamp TEXT)''')
    conn.commit()
    return conn, cursor

def read_and_store_data(ser, cursor, conn):
    while True:
        try:
            # قراءة البيانات من Arduino
            data = ser.readline().decode('utf-8').strip()
            
            # تحقق من أن البيانات رقمية
            if data.replace('.', '', 1).isdigit():
                current = float(data)

                # استخراج الوقت الحالي بصيغة HH:MM:SS
                current_time = datetime.now().strftime('%H:%M:%S')

                # إدخال البيانات في قاعدة البيانات
                cursor.execute("INSERT INTO readings (current, timestamp) VALUES (?, ?)", (current, current_time))
                conn.commit()

                print(f"تم إدخال التيار: {current} أمبير، الوقت: {current_time}")
            else:
                print(f"بيانات غير صالحة: {data}")
        except Exception as e:
            print(f"خطأ: {e}")
        time.sleep(1)  # انتظار ثانية قبل القراءة التالية

if __name__ == "__main__":
    try:
        # إعداد الاتصال التسلسلي مع Arduino
        with serial.Serial('COM3', 9600, timeout=1) as ser:
            conn, cursor = setup_database()
            read_and_store_data(ser, cursor, conn)
    except serial.SerialException as e:
        print(f"خطأ في الاتصال التسلسلي: {e}")
    except KeyboardInterrupt:
        print("تم إيقاف البرنامج من قبل المستخدم.")
    finally:
        conn.close()
        print("تم إغلاق قاعدة البيانات.")
