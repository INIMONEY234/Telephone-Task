// Task & Assignment
// For this exercise, our goal is to create a telephone package. The telephone class should expose 3 different methods.

// AddPhoneNumber - For adding a new phone number
// RemovePhoneNumber - For removing a phone number
// DialPhoneNumber - For dialling a phone number (only phone numbers that have been added can be dialled)
// The telephone class should also maintain a list of observers and notify them whenever a phone number is dialled. 


// Requirements

// Create a telephone class. It should expose 3 public methods - AddPhoneNumber, RemovePhoneNumber, and DialPhoneNumber.
// Update the telephone class, so it uses the observer pattern (have methods to add, remove and notify observers)
// Create a class for the observer, it should have a method that can be called by the telephone class to notify it. 
// Have the telephone class notify the observers any time a phone number is dialed. 
// Add two observers to the telephone class

//  The first one should print the phone number
//   The second one should print `Now Dialling 2347023232`

//Subject class 

class Telephone {
    constructor() {
        this.phoneNumbers = new Set();
        this.observers = [];
    }

    addPhoneNumber(phoneNumber) {
      this.phoneNumbers.add(phoneNumber);
    }

    removePhoneNumber(phoneNumber) {
        this.phoneNumbers.delete(phoneNumber);
    }

    dialPhoneNumber(phoneNumber) {
        if (this.phoneNumbers.has(phoneNumber)) {
            this.notifyObservers(phoneNumber);
        } else {
            console.log(`Phone number ${phoneNumber} not found.`);
        }
    }

    addObserver(observer) {
        this.observers.push(observer);
    }

    removeObserver(observer) {
        this.observers = this.observers.filter(obs => obs !== observer);
    }

    notifyObservers(phoneNumber){
        this.observers.forEach(observer => observer.notify(phoneNumber));
    }   
} 

// Observer class

class Observer {
    notify(phoneNumber) {
        throw new Error("notify() must be implemented");
    }
}

class Observer1 extends Observer {
    notify(phoneNumber) {
        console.log(phoneNumber);
    }
}

class Observer2 extends Observer {
    notify(phoneNumber) {
        console.log(`Now Dialling ${phoneNumber}`);
    }
}

// Create new objects to instantiate the classes 

const telephone = new Telephone();

const observer1 = new Observer1();
const observer2 = new Observer2();

console.log("======== PHONE TASK ========");

telephone.addObserver(observer1);
telephone.addObserver(observer2);

telephone.addPhoneNumber("1234567890");
telephone.addPhoneNumber("2347023232");

console.log("======== Dial First Number ========");
telephone.dialPhoneNumber("1234567890");

console.log("======== Dial Second Number ========");
telephone.dialPhoneNumber("2347023232");