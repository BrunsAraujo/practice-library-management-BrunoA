class LibraryItem{
    constructor(title, id){
        this.title = title;
        this.id = id;
        this.isAvailable = true;
    }
    checkout(){
        if(this.isAvailable) {
            this.isAvailable = false;
            console.log(`${this.title} has been checked out.`);
        }else {
            console.log(`${this.title} is currently unavailable.`);
        }
    }
returnItem() {
  this.isAvailable = true;
  console.log(`${this.title} has been returned.`);
}
    displayInfo() {
    console.log(`ID: ${this.id}, Title: ${this.title}, Available: ${this.isAvailable}`);
  }
}
class Book extends LibraryItem {
  constructor(title, id, author, genre) {
    super(title, id);
    this.author = author;
    this.genre = genre;
  }

  displayInfo() {
    super.displayInfo();
    console.log(`Author: ${this.author}, Genre: ${this.genre}`);
  }
}

class DVD extends LibraryItem {
  constructor(title, id, director, duration) {
    super(title, id);
    this.director = director;
    this.duration = duration;
  }

  displayInfo() {
    super.displayInfo();
    console.log(`Director: ${this.director}, Duration: ${this.duration} mins`);
  }
}

class Magazine extends LibraryItem {
  constructor(title, id, issueNumber, publisher) {
    super(title, id);
    this.issueNumber = issueNumber;
    this.publisher = publisher;
  }

  displayInfo() {
    super.displayInfo();
    console.log(`Issue #: ${this.issueNumber}, Publisher: ${this.publisher}`);
  }
}

let book1 = new Book("The Eye of the Needle", 123456, "Ken Follett", "Fiction");
let dvd1 = new DVD("Songs of Innocence", 234567, "U2", "Pop/Rock");
let mag1 = new Magazine("Time", 789654, 202, "Time Inc");


book1.displayInfo();
dvd1.displayInfo();
mag1.displayInfo();