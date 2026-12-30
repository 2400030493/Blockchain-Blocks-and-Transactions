
import hashlib
import json
from datetime import datetime

# Store blockchain and pending transactions
blockchain = []
pending_transactions = []


# Calculate SHA-256 hash
def calculate_hash(data):
    encoded_data = json.dumps(data, sort_keys=True).encode()
    return hashlib.sha256(encoded_data).hexdigest()


# Add a transaction
def add_transaction():
    transaction = input("Enter transaction: ")

    if transaction.strip() == "":
        print("Please enter a valid transaction.")
        return

    pending_transactions.append(transaction)
    print("Transaction added successfully!")


# Create a new block
def create_block():

    if len(pending_transactions) == 0:
        print("Add at least one transaction first.")
        return

    index = len(blockchain)

    # Set previous hash
    if index == 0:
        previous_hash = "0" * 64
    else:
        previous_hash = blockchain[-1]["hash"]

    # Prepare block information
    block = {
        "index": index,
        "timestamp": str(datetime.now()),
        "transactions": pending_transactions.copy(),
        "previous_hash": previous_hash
    }

    # Calculate current block hash
    block["hash"] = calculate_hash(block)

    # Add block to blockchain
    blockchain.append(block)

    # Clear pending transactions
    pending_transactions.clear()

    print("\nBlock created successfully!")


# Display pending transactions
def display_transactions():

    print("\nPending Transactions:")

    if not pending_transactions:
        print("No pending transactions.")
    else:
        for transaction in pending_transactions:
            print("-", transaction)


# Display blockchain
def display_blockchain():

    if not blockchain:
        print("\nBlockchain is empty.")
        return

    print("\n========== BLOCKCHAIN ==========")

    for block in blockchain:

        print("\nBlock Number:", block["index"])
        print("Timestamp:", block["timestamp"])

        print("Transactions:")
        for transaction in block["transactions"]:
            print("-", transaction)

        print("\nPrevious Hash:")
        print(block["previous_hash"])

        print("\nCurrent Hash:")
        print(block["hash"])

        print("--------------------------------")


# Reset blockchain
def reset_blockchain():

    blockchain.clear()
    pending_transactions.clear()

    print("Blockchain reset successfully!")


# Main menu
while True:

    print("\n===== BLOCKCHAIN SIMULATOR =====")
    print("1. Add Transaction")
    print("2. Create Block")
    print("3. Display Pending Transactions")
    print("4. Display Blockchain")
    print("5. Reset Blockchain")
    print("6. Exit")

    choice = input("\nEnter your choice: ")

    if choice == "1":
        add_transaction()

    elif choice == "2":
        create_block()

    elif choice == "3":
        display_transactions()

    elif choice == "4":
        display_blockchain()

    elif choice == "5":
        reset_blockchain()

    elif choice == "6":
        print("Exiting Blockchain Simulator.")
        break

    else:
        print("Invalid choice. Please try again.")
