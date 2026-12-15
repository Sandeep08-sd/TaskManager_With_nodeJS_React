class BankAccount {
  // Private field (enforced at the language level with #)
  #balance = 0;

  constructor(owner, initialBalance = 0) {
    this.owner = owner;
    this.#balance = initialBalance;
  }

  // Instance method (placed on BankAccount.prototype)
  deposit(amount) {
    if (amount <= 0) throw new Error("Deposit must be positive");
    this.#balance += amount;
    return this.#balance;
  }

  // Getter for computed read access
  get balance() {
    return this.#balance;
  }

  // Static method (called on BankAccount, not on an instance)
  static createGuestAccount() {
    return new BankAccount("Guest", 0);
  }
}

const acct = new BankAccount("Asha", 500);
acct.deposit(250);
console.log(acct.balance); // 750
console.log(BankAccount.createGuestAccount().owner); // "Guest"