# Telephone-Task

# 📞 Telephone Observer Package

### ✍️ Developed by **Dev INIMONEY TECH BOSS**

---

## 📌 Overview

This project demonstrates the implementation of the **Observer Design Pattern** using a simple **Telephone system** in JavaScript.

The system allows:

* Adding phone numbers
* Removing phone numbers
* Dialing phone numbers (only if they exist)
* Notifying registered observers whenever a number is dialed

---

## 🎯 Objective

To build a **Telephone class** that:

* Manages a list of phone numbers
* Maintains a list of observers
* Notifies observers whenever a valid phone number is dialed

---

## 🧠 Design Pattern Used

### Observer Pattern

The **Observer Pattern** is used to:

* Establish a **one-to-many relationship**
* Allow multiple observers to react when an event occurs (dialing a number)

---

## 🧩⚙️ Features

* ✅ Add phone numbers
* ❌ Remove phone numbers
* 📲 Dial only registered numbers
* 👀 Register observers
* 🔕 Remove observers
* 🔔 Notify all observers when a number is dialed

---

## 🧪🏗️ How It Works

1. Phone numbers are stored using a **Set** (to avoid duplicates)
2. Observers are stored in an **array**
3. When a number is dialed:

   * The system checks if it exists
   * If yes → all observers are notified
   * If no → error message is displayed

---

## 👥 Observers Behavior

| Observer  | Action                         |
| --------- | ------------------------------ |
| Observer1 | Prints the phone number        |
| Observer2 | Prints "Now Dialling {number}" |

---

## 🚀 Key Learning Points

* Understanding **Observer Pattern**
* Separation of concerns
* Event-driven programming concept
* Clean and modular JavaScript class design

---

## 🧾 License

This project is created for educational purposes.

---

## 💡 Author

**INIMONEY TECH BOSS**
Building practical solutions with clean code 🚀

---
