
class Person {
  constructor(name, surname) {
    this.name = name;
    this.surname = surname;
  }

  print() {
    console.log(`Имя: ${this.name}, Фамилия: ${this.surname}`);
  }
}

class User extends Person {
  #password; 

  constructor(name, surname, password) {
    super(name, surname);
    this.#password = password;
  }

  async print() {
    let inputPassword = prompt("Введите пароль:");

    if (inputPassword === this.#password) {
      super.print();
    } else {
      console.log("Неверный пароль!");
    }
  }
}


const person = new Person("Иван", "Иванов");
person.print();

const user = new User("Петр", "Петров", "1234");
user.print();