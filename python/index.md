# 🐍 Python Complete Learning Guide

Master Python programming from beginner to advanced level!

## 📋 Course Overview

Python is one of the most popular and versatile programming languages. This comprehensive course covers everything from basic syntax to advanced concepts, frameworks, and real-world applications.

### What You'll Learn:
- Python fundamentals and syntax
- Data structures and algorithms
- Object-oriented programming
- File handling and databases
- Web development with Flask/Django
- Data science and machine learning basics
- Testing and debugging
- Best practices and design patterns

## 🎯 Prerequisites

- Basic computer literacy
- Logical thinking skills
- No prior programming experience required

## 📚 Course Modules

### Module 1: Python Fundamentals
**Duration: 3-4 hours**

#### 1.1 Introduction to Python

Python is a high-level, interpreted programming language known for its simplicity and readability.

**Why Python?**
- Easy to learn and read
- Versatile (web, data science, AI, automation)
- Large community and libraries
- Cross-platform compatibility
- High demand in job market

**Python Applications:**
- Web Development (Django, Flask)
- Data Science (NumPy, Pandas, Matplotlib)
- Machine Learning (Scikit-learn, TensorFlow)
- Automation and Scripting
- Desktop Applications (Tkinter, PyQt)

#### 1.2 Installing Python

**Windows Installation:**
```bash
# Download from python.org
# Run installer with "Add to PATH" checked
# Verify installation
python --version
pip --version
```

**macOS Installation:**
```bash
# Using Homebrew
brew install python

# Or download from python.org
# Verify installation
python3 --version
pip3 --version
```

**Linux Installation:**
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install python3 python3-pip

# CentOS/RHEL
sudo yum install python3 python3-pip

# Verify installation
python3 --version
pip3 --version
```

#### 1.3 Python Development Environment

**IDE Options:**
- **VS Code**: Lightweight, extensible
- **PyCharm**: Full-featured, professional
- **Jupyter Notebook**: Interactive development
- **Sublime Text**: Fast, customizable
- **Vim/Emacs**: Terminal-based

**Virtual Environments:**
```bash
# Create virtual environment
python -m venv myenv

# Activate (Windows)
myenv\Scripts\activate

# Activate (macOS/Linux)
source myenv/bin/activate

# Install packages
pip install requests numpy pandas

# Create requirements file
pip freeze > requirements.txt

# Install from requirements
pip install -r requirements.txt

# Deactivate environment
deactivate
```

#### 1.4 Your First Python Program

**Hello World:**
```python
# hello.py
print("Hello, World!")
print("Welcome to Python programming!")

# Running the program
# python hello.py
```

**Interactive Python (REPL):**
```python
# Start Python interpreter
python

# Try some commands
>>> print("Hello, Python!")
>>> 2 + 3
>>> exit()
```

### Module 2: Python Syntax and Data Types
**Duration: 4-5 hours**

#### 2.1 Variables and Assignment

**Variable Basics:**
```python
# Variable assignment
name = "Alice"
age = 25
height = 5.6
is_student = True

# Multiple assignment
x, y, z = 1, 2, 3
a = b = c = 0

# Variable naming rules
# Valid names
user_name = "John"
firstName = "Jane"
age2 = 30

# Invalid names (will cause errors)
# 2age = 30        # Can't start with number
# user-name = "John"  # Can't use hyphens
# class = "Python"    # Can't use keywords
```

#### 2.2 Data Types

**Basic Data Types:**
```python
# Numbers
integer_num = 42
float_num = 3.14159
complex_num = 3 + 4j

# Strings
single_quote = 'Hello'
double_quote = "World"
multiline = """This is a
multiline string"""

# Boolean
is_true = True
is_false = False

# None type
empty_value = None

# Check data type
print(type(age))        # <class 'int'>
print(type(height))     # <class 'float'>
print(type(name))       # <class 'str'>
```

#### 2.3 String Operations

**String Manipulation:**
```python
# String creation
first_name = "John"
last_name = "Doe"

# String concatenation
full_name = first_name + " " + last_name
greeting = "Hello, " + full_name + "!"

# String formatting
# Method 1: format()
message = "My name is {} and I'm {} years old".format(name, age)

# Method 2: f-strings (Python 3.6+)
message = f"My name is {name} and I'm {age} years old"

# Method 3: % formatting (older style)
message = "My name is %s and I'm %d years old" % (name, age)

# String methods
text = "  Hello, World!  "
print(text.upper())         # "  HELLO, WORLD!  "
print(text.lower())         # "  hello, world!  "
print(text.strip())         # "Hello, World!"
print(text.replace("Hello", "Hi"))  # "  Hi, World!  "
print(text.split(","))      # ["  Hello", " World!  "]

# String slicing
text = "Python Programming"
print(text[0])      # "P"
print(text[-1])     # "g"
print(text[0:6])    # "Python"
print(text[7:])     # "Programming"
print(text[:6])     # "Python"
print(text[::2])    # "Pto rgamn"
```

#### 2.4 Numbers and Math Operations

**Arithmetic Operations:**
```python
# Basic operations
a = 10
b = 3

addition = a + b        # 13
subtraction = a - b     # 7
multiplication = a * b  # 30
division = a / b        # 3.333...
floor_division = a // b # 3
modulus = a % b         # 1
exponentiation = a ** b # 1000

# Math module
import math

print(math.sqrt(16))    # 4.0
print(math.ceil(3.2))   # 4
print(math.floor(3.8))  # 3
print(math.pi)          # 3.141592653589793

# Random module
import random

print(random.randint(1, 10))    # Random integer between 1-10
print(random.random())          # Random float between 0-1
print(random.choice(['a', 'b', 'c']))  # Random choice from list
```

### Module 3: Control Structures
**Duration: 3-4 hours**

#### 3.1 Conditional Statements

**If Statements:**
```python
# Basic if statement
age = 18

if age >= 18:
    print("You are an adult")

# If-else statement
if age >= 18:
    print("You are an adult")
else:
    print("You are a minor")

# If-elif-else statement
score = 85

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
elif score >= 60:
    grade = "D"
else:
    grade = "F"

print(f"Your grade is: {grade}")

# Nested if statements
weather = "sunny"
temperature = 25

if weather == "sunny":
    if temperature > 20:
        print("Perfect day for outdoor activities!")
    else:
        print("Sunny but a bit cold")
else:
    print("Not a sunny day")
```

**Logical Operators:**
```python
# and, or, not operators
age = 25
income = 50000

# and operator
if age >= 18 and income >= 30000:
    print("Eligible for loan")

# or operator
if age < 18 or age > 65:
    print("Eligible for discount")

# not operator
if not (age < 18):
    print("Not a minor")

# Comparison operators
x = 10
y = 20

print(x == y)   # False (equal to)
print(x != y)   # True (not equal to)
print(x < y)    # True (less than)
print(x > y)    # False (greater than)
print(x <= y)   # True (less than or equal to)
print(x >= y)   # False (greater than or equal to)
```

#### 3.2 Loops

**For Loops:**
```python
# Basic for loop
fruits = ["apple", "banana", "orange"]

for fruit in fruits:
    print(f"I like {fruit}")

# Range function
for i in range(5):          # 0, 1, 2, 3, 4
    print(i)

for i in range(1, 6):       # 1, 2, 3, 4, 5
    print(i)

for i in range(0, 10, 2):   # 0, 2, 4, 6, 8
    print(i)

# Enumerate function
for index, fruit in enumerate(fruits):
    print(f"{index}: {fruit}")

# Loop with else
for i in range(3):
    print(i)
else:
    print("Loop completed normally")
```

**While Loops:**
```python
# Basic while loop
count = 0
while count < 5:
    print(f"Count: {count}")
    count += 1

# While with condition
user_input = ""
while user_input.lower() != "quit":
    user_input = input("Enter command (quit to exit): ")
    print(f"You entered: {user_input}")

# Infinite loop with break
while True:
    number = int(input("Enter a number (0 to exit): "))
    if number == 0:
        break
    print(f"Square: {number ** 2}")
```

**Loop Control:**
```python
# Break and continue
for i in range(10):
    if i == 3:
        continue    # Skip iteration when i is 3
    if i == 7:
        break       # Exit loop when i is 7
    print(i)

# Nested loops
for i in range(3):
    for j in range(3):
        print(f"({i}, {j})")
```

### Module 4: Data Structures
**Duration: 5-6 hours**

#### 4.1 Lists

**List Basics:**
```python
# Creating lists
numbers = [1, 2, 3, 4, 5]
fruits = ["apple", "banana", "orange"]
mixed = [1, "hello", 3.14, True]
empty_list = []

# Accessing elements
print(fruits[0])        # "apple"
print(fruits[-1])       # "orange" (last element)
print(fruits[1:3])      # ["banana", "orange"]

# List methods
fruits.append("grape")          # Add to end
fruits.insert(1, "kiwi")        # Insert at index
fruits.remove("banana")         # Remove first occurrence
popped = fruits.pop()           # Remove and return last element
fruits.extend(["mango", "berry"])  # Add multiple elements

# List operations
print(len(fruits))              # Length
print("apple" in fruits)        # Check membership
fruits.sort()                   # Sort in place
fruits.reverse()                # Reverse in place

# List comprehension
squares = [x**2 for x in range(10)]
even_squares = [x**2 for x in range(10) if x % 2 == 0]
```

#### 4.2 Tuples

**Tuple Basics:**
```python
# Creating tuples
coordinates = (10, 20)
colors = ("red", "green", "blue")
single_element = (42,)          # Note the comma
empty_tuple = ()

# Accessing elements
print(coordinates[0])           # 10
print(colors[-1])               # "blue"

# Tuple unpacking
x, y = coordinates
r, g, b = colors

# Tuple methods
numbers = (1, 2, 3, 2, 4, 2)
print(numbers.count(2))         # 3
print(numbers.index(3))         # 2

# Named tuples
from collections import namedtuple

Point = namedtuple('Point', ['x', 'y'])
p = Point(10, 20)
print(p.x, p.y)                # 10 20
```

#### 4.3 Dictionaries

**Dictionary Basics:**
```python
# Creating dictionaries
student = {
    "name": "Alice",
    "age": 20,
    "grade": "A",
    "subjects": ["Math", "Physics", "Chemistry"]
}

# Accessing values
print(student["name"])          # "Alice"
print(student.get("age"))       # 20
print(student.get("height", "Not found"))  # "Not found"

# Modifying dictionaries
student["age"] = 21             # Update value
student["height"] = 5.6         # Add new key-value pair
del student["grade"]            # Delete key-value pair

# Dictionary methods
print(student.keys())           # dict_keys(['name', 'age', 'subjects', 'height'])
print(student.values())         # dict_values(['Alice', 21, ['Math', 'Physics', 'Chemistry'], 5.6])
print(student.items())          # dict_items([('name', 'Alice'), ...])

# Iterating through dictionaries
for key in student:
    print(f"{key}: {student[key]}")

for key, value in student.items():
    print(f"{key}: {value}")

# Dictionary comprehension
squares_dict = {x: x**2 for x in range(5)}
```

#### 4.4 Sets

**Set Basics:**
```python
# Creating sets
fruits = {"apple", "banana", "orange"}
numbers = set([1, 2, 3, 4, 5])
empty_set = set()               # Note: {} creates empty dict

# Set operations
fruits.add("grape")             # Add element
fruits.remove("banana")         # Remove element (raises error if not found)
fruits.discard("kiwi")          # Remove element (no error if not found)

# Set mathematics
set1 = {1, 2, 3, 4, 5}
set2 = {4, 5, 6, 7, 8}

union = set1 | set2             # {1, 2, 3, 4, 5, 6, 7, 8}
intersection = set1 & set2      # {4, 5}
difference = set1 - set2        # {1, 2, 3}
symmetric_diff = set1 ^ set2    # {1, 2, 3, 6, 7, 8}

# Set comprehension
even_squares = {x**2 for x in range(10) if x % 2 == 0}
```

### Module 5: Functions
**Duration: 4-5 hours**

#### 5.1 Function Basics

**Defining Functions:**
```python
# Basic function
def greet():
    print("Hello, World!")

# Call the function
greet()

# Function with parameters
def greet_person(name):
    print(f"Hello, {name}!")

greet_person("Alice")

# Function with return value
def add_numbers(a, b):
    result = a + b
    return result

sum_result = add_numbers(5, 3)
print(sum_result)               # 8

# Function with multiple parameters and default values
def introduce(name, age, city="Unknown"):
    return f"My name is {name}, I'm {age} years old, and I live in {city}"

print(introduce("Bob", 25))
print(introduce("Carol", 30, "New York"))
```

#### 5.2 Advanced Function Features

**Variable Arguments:**
```python
# *args - variable number of arguments
def sum_all(*args):
    return sum(args)

print(sum_all(1, 2, 3, 4, 5))  # 15

# **kwargs - keyword arguments
def print_info(**kwargs):
    for key, value in kwargs.items():
        print(f"{key}: {value}")

print_info(name="Alice", age=25, city="Boston")

# Combining all types
def complex_function(required, *args, default="default", **kwargs):
    print(f"Required: {required}")
    print(f"Args: {args}")
    print(f"Default: {default}")
    print(f"Kwargs: {kwargs}")

complex_function("must_have", 1, 2, 3, default="changed", extra="info")
```

**Lambda Functions:**
```python
# Lambda (anonymous) functions
square = lambda x: x**2
print(square(5))                # 25

# Lambda with multiple parameters
add = lambda x, y: x + y
print(add(3, 4))                # 7

# Using lambda with built-in functions
numbers = [1, 2, 3, 4, 5]
squared = list(map(lambda x: x**2, numbers))
even_numbers = list(filter(lambda x: x % 2 == 0, numbers))
```

#### 5.3 Scope and Closures

**Variable Scope:**
```python
# Global variable
global_var = "I'm global"

def outer_function():
    # Local variable
    outer_var = "I'm in outer function"
    
    def inner_function():
        # Local to inner function
        inner_var = "I'm in inner function"
        print(global_var)   # Access global
        print(outer_var)    # Access outer
        print(inner_var)    # Access local
    
    inner_function()

outer_function()

# Global and nonlocal keywords
counter = 0

def increment():
    global counter
    counter += 1

def outer():
    x = 10
    
    def inner():
        nonlocal x
        x += 1
        return x
    
    return inner

closure = outer()
print(closure())                # 11
print(closure())                # 12
```

#### 5.4 Decorators

**Basic Decorators:**
```python
# Simple decorator
def my_decorator(func):
    def wrapper():
        print("Before function call")
        func()
        print("After function call")
    return wrapper

@my_decorator
def say_hello():
    print("Hello!")

say_hello()

# Decorator with arguments
def repeat(times):
    def decorator(func):
        def wrapper(*args, **kwargs):
            for _ in range(times):
                result = func(*args, **kwargs)
            return result
        return wrapper
    return decorator

@repeat(3)
def greet(name):
    print(f"Hello, {name}!")

greet("Alice")

# Built-in decorators
class MyClass:
    def __init__(self, value):
        self._value = value
    
    @property
    def value(self):
        return self._value
    
    @value.setter
    def value(self, new_value):
        if new_value < 0:
            raise ValueError("Value must be positive")
        self._value = new_value
    
    @staticmethod
    def static_method():
        return "This is a static method"
    
    @classmethod
    def class_method(cls):
        return f"This is a class method of {cls.__name__}"
```

### Module 6: Object-Oriented Programming
**Duration: 5-6 hours**

#### 6.1 Classes and Objects

**Basic Class Definition:**
```python
# Simple class
class Dog:
    # Class variable
    species = "Canis lupus"
    
    # Constructor
    def __init__(self, name, age):
        self.name = name        # Instance variable
        self.age = age          # Instance variable
    
    # Instance method
    def bark(self):
        return f"{self.name} says Woof!"
    
    # Instance method with parameters
    def celebrate_birthday(self):
        self.age += 1
        return f"{self.name} is now {self.age} years old!"

# Creating objects
my_dog = Dog("Buddy", 3)
another_dog = Dog("Max", 5)

# Accessing attributes and methods
print(my_dog.name)              # "Buddy"
print(my_dog.bark())            # "Buddy says Woof!"
print(my_dog.celebrate_birthday())  # "Buddy is now 4 years old!"
```

#### 6.2 Inheritance

**Basic Inheritance:**
```python
# Base class
class Animal:
    def __init__(self, name, species):
        self.name = name
        self.species = species
    
    def make_sound(self):
        return "Some generic animal sound"
    
    def info(self):
        return f"{self.name} is a {self.species}"

# Derived class
class Dog(Animal):
    def __init__(self, name, breed):
        super().__init__(name, "Dog")
        self.breed = breed
    
    # Override parent method
    def make_sound(self):
        return "Woof!"
    
    # New method specific to Dog
    def fetch(self):
        return f"{self.name} is fetching the ball!"

class Cat(Animal):
    def __init__(self, name, color):
        super().__init__(name, "Cat")
        self.color = color
    
    def make_sound(self):
        return "Meow!"
    
    def climb(self):
        return f"{self.name} is climbing a tree!"

# Using inheritance
dog = Dog("Buddy", "Golden Retriever")
cat = Cat("Whiskers", "Orange")

print(dog.info())               # "Buddy is a Dog"
print(dog.make_sound())         # "Woof!"
print(dog.fetch())              # "Buddy is fetching the ball!"

print(cat.info())               # "Whiskers is a Cat"
print(cat.make_sound())         # "Meow!"
print(cat.climb())              # "Whiskers is climbing a tree!"
```

#### 6.3 Polymorphism and Encapsulation

**Polymorphism:**
```python
# Polymorphism example
def animal_concert(animals):
    for animal in animals:
        print(f"{animal.name}: {animal.make_sound()}")

animals = [
    Dog("Buddy", "Golden Retriever"),
    Cat("Whiskers", "Orange"),
    Dog("Rex", "German Shepherd")
]

animal_concert(animals)
```

**Encapsulation:**
```python
class BankAccount:
    def __init__(self, account_number, initial_balance=0):
        self.account_number = account_number
        self._balance = initial_balance      # Protected attribute
        self.__pin = "1234"                  # Private attribute
    
    # Public method
    def get_balance(self):
        return self._balance
    
    # Public method
    def deposit(self, amount):
        if amount > 0:
            self._balance += amount
            return f"Deposited ${amount}. New balance: ${self._balance}"
        return "Invalid deposit amount"
    
    # Public method
    def withdraw(self, amount, pin):
        if not self.__validate_pin(pin):
            return "Invalid PIN"
        
        if amount > 0 and amount <= self._balance:
            self._balance -= amount
            return f"Withdrew ${amount}. New balance: ${self._balance}"
        return "Invalid withdrawal amount"
    
    # Private method
    def __validate_pin(self, pin):
        return pin == self.__pin
    
    # Property decorator
    @property
    def balance(self):
        return self._balance
    
    # String representation
    def __str__(self):
        return f"Account {self.account_number}: ${self._balance}"

# Using the class
account = BankAccount("12345", 1000)
print(account.deposit(500))
print(account.withdraw(200, "1234"))
print(account.balance)          # Using property
print(account)                  # Using __str__ method
```

#### 6.4 Special Methods (Magic Methods)

**Common Magic Methods:**
```python
class Vector:
    def __init__(self, x, y):
        self.x = x
        self.y = y
    
    # String representation for users
    def __str__(self):
        return f"Vector({self.x}, {self.y})"
    
    # String representation for developers
    def __repr__(self):
        return f"Vector({self.x!r}, {self.y!r})"
    
    # Addition
    def __add__(self, other):
        return Vector(self.x + other.x, self.y + other.y)
    
    # Subtraction
    def __sub__(self, other):
        return Vector(self.x - other.x, self.y - other.y)
    
    # Multiplication (scalar)
    def __mul__(self, scalar):
        return Vector(self.x * scalar, self.y * scalar)
    
    # Equality
    def __eq__(self, other):
        return self.x == other.x and self.y == other.y
    
    # Length
    def __len__(self):
        return int((self.x**2 + self.y**2)**0.5)
    
    # Boolean conversion
    def __bool__(self):
        return self.x != 0 or self.y != 0

# Using magic methods
v1 = Vector(2, 3)
v2 = Vector(1, 4)

print(v1)                       # Vector(2, 3)
print(v1 + v2)                  # Vector(3, 7)
print(v1 * 2)                   # Vector(4, 6)
print(v1 == v2)                 # False
print(len(v1))                  # 3
print(bool(Vector(0, 0)))       # False
```

### Module 7: File Handling and I/O
**Duration: 3-4 hours**

#### 7.1 File Operations

**Basic File Operations:**
```python
# Writing to a file
with open("example.txt", "w") as file:
    file.write("Hello, World!\n")
    file.write("This is a text file.\n")

# Reading from a file
with open("example.txt", "r") as file:
    content = file.read()
    print(content)

# Reading line by line
with open("example.txt", "r") as file:
    for line in file:
        print(line.strip())  # strip() removes newline characters

# Reading all lines into a list
with open("example.txt", "r") as file:
    lines = file.readlines()
    print(lines)

# Appending to a file
with open("example.txt", "a") as file:
    file.write("This line is appended.\n")
```

**File Modes:**
```python
# Different file modes
# "r" - Read (default)
# "w" - Write (overwrites existing file)
# "a" - Append
# "x" - Create (fails if file exists)
# "b" - Binary mode
# "t" - Text mode (default)
# "+" - Read and write

# Binary file operations
with open("image.jpg", "rb") as file:
    binary_data = file.read()

# Working with CSV files
import csv

# Writing CSV
data = [
    ["Name", "Age", "City"],
    ["Alice", 25, "New York"],
    ["Bob", 30, "San Francisco"],
    ["Carol", 35, "Chicago"]
]

with open("people.csv", "w", newline="") as file:
    writer = csv.writer(file)
    writer.writerows(data)

# Reading CSV
with open("people.csv", "r") as file:
    reader = csv.reader(file)
    for row in reader:
        print(row)

# CSV with dictionaries
with open("people.csv", "r") as file:
    reader = csv.DictReader(file)
    for row in reader:
        print(f"{row['Name']} is {row['Age']} years old")
```

#### 7.2 JSON Handling

**Working with JSON:**
```python
import json

# Python data to JSON
data = {
    "name": "Alice",
    "age": 25,
    "city": "New York",
    "hobbies": ["reading", "swimming", "coding"]
}

# Write JSON to file
with open("data.json", "w") as file:
    json.dump(data, file, indent=4)

# Convert to JSON string
json_string = json.dumps(data, indent=2)
print(json_string)

# Read JSON from file
with open("data.json", "r") as file:
    loaded_data = json.load(file)
    print(loaded_data)

# Parse JSON string
parsed_data = json.loads(json_string)
print(parsed_data["name"])

# Handling JSON with custom objects
class Person:
    def __init__(self, name, age):
        self.name = name
        self.age = age
    
    def to_dict(self):
        return {"name": self.name, "age": self.age}
    
    @classmethod
    def from_dict(cls, data):
        return cls(data["name"], data["age"])

# Custom JSON encoder
class PersonEncoder(json.JSONEncoder):
    def default(self, obj):
        if isinstance(obj, Person):
            return obj.to_dict()
        return super().default(obj)

person = Person("Alice", 25)
json_string = json.dumps(person, cls=PersonEncoder)
```

#### 7.3 Exception Handling

**Basic Exception Handling:**
```python
# Try-except block
try:
    number = int(input("Enter a number: "))
    result = 10 / number
    print(f"Result: {result}")
except ValueError:
    print("Invalid input! Please enter a valid number.")
except ZeroDivisionError:
    print("Cannot divide by zero!")

# Multiple exceptions
try:
    file = open("nonexistent.txt", "r")
    content = file.read()
except (FileNotFoundError, PermissionError) as e:
    print(f"File error: {e}")

# Exception with else and finally
try:
    file = open("example.txt", "r")
    content = file.read()
except FileNotFoundError:
    print("File not found!")
else:
    print("File read successfully!")
    print(content)
finally:
    print("This always executes")
    if 'file' in locals() and not file.closed:
        file.close()
```

**Custom Exceptions:**
```python
# Custom exception classes
class CustomError(Exception):
    """Base class for custom exceptions"""
    pass

class ValidationError(CustomError):
    """Raised when validation fails"""
    pass

class NetworkError(CustomError):
    """Raised when network operation fails"""
    pass

# Using custom exceptions
def validate_age(age):
    if age < 0:
        raise ValidationError("Age cannot be negative")
    if age > 150:
        raise ValidationError("Age seems unrealistic")
    return True

try:
    age = -5
    validate_age(age)
except ValidationError as e:
    print(f"Validation error: {e}")

# Raising exceptions
def divide(a, b):
    if b == 0:
        raise ValueError("Cannot divide by zero")
    return a / b

try:
    result = divide(10, 0)
except ValueError as e:
    print(f"Error: {e}")
```

### Module 8: Modules and Packages
**Duration: 3-4 hours**

#### 8.1 Importing Modules

**Built-in Modules:**
```python
# Different ways to import
import math
import random as rand
from datetime import datetime, timedelta
from os import path, listdir

# Using imported modules
print(math.pi)
print(rand.randint(1, 10))
print(datetime.now())
print(path.exists("example.txt"))

# Import all (not recommended)
from math import *
print(sqrt(16))  # Can cause namespace pollution
```

#### 8.2 Creating Custom Modules

**my_module.py:**
```python
# my_module.py
"""
This is a custom module for mathematical operations.
"""

PI = 3.14159

def circle_area(radius):
    """Calculate the area of a circle."""
    return PI * radius ** 2

def circle_circumference(radius):
    """Calculate the circumference of a circle."""
    return 2 * PI * radius

class Calculator:
    """A simple calculator class."""
    
    @staticmethod
    def add(a, b):
        return a + b
    
    @staticmethod
    def multiply(a, b):
        return a * b

# This code runs only when the module is executed directly
if __name__ == "__main__":
    print("Testing my_module...")
    print(f"Area of circle with radius 5: {circle_area(5)}")
```

**Using the custom module:**
```python
# main.py
import my_module

# Using module functions and variables
print(my_module.PI)
print(my_module.circle_area(10))

# Using module class
calc = my_module.Calculator()
print(calc.add(5, 3))

# Alternative import methods
from my_module import circle_area, Calculator
print(circle_area(7))
```

#### 8.3 Packages

**Creating a Package:**
```
my_package/
    __init__.py
    math_utils.py
    string_utils.py
    subpackage/
        __init__.py
        advanced_math.py
```

**my_package/__init__.py:**
```python
# __init__.py
"""
My custom package for various utilities.
"""

from .math_utils import add, multiply
from .string_utils import capitalize_words

__version__ = "1.0.0"
__all__ = ["add", "multiply", "capitalize_words"]
```

**my_package/math_utils.py:**
```python
# math_utils.py
def add(a, b):
    return a + b

def multiply(a, b):
    return a * b

def power(base, exponent):
    return base ** exponent
```

**Using the package:**
```python
# Using the package
import my_package
from my_package import string_utils
from my_package.subpackage import advanced_math

print(my_package.add(5, 3))
print(string_utils.capitalize_words("hello world"))
```

#### 8.4 Popular Python Libraries

**Essential Libraries:**
```python
# requests - HTTP library
import requests

response = requests.get("https://api.github.com/users/octocat")
data = response.json()
print(data["name"])

# datetime - Date and time handling
from datetime import datetime, timedelta

now = datetime.now()
tomorrow = now + timedelta(days=1)
print(f"Tomorrow: {tomorrow.strftime('%Y-%m-%d %H:%M:%S')}")

# os and pathlib - Operating system interface
import os
from pathlib import Path

print(os.getcwd())  # Current working directory
home = Path.home()
print(home)

# collections - Specialized container datatypes
from collections import Counter, defaultdict, namedtuple

# Counter
text = "hello world"
letter_count = Counter(text)
print(letter_count)  # Counter({'l': 3, 'o': 2, 'h': 1, 'e': 1, ' ': 1, 'w': 1, 'r': 1, 'd': 1})

# defaultdict
dd = defaultdict(list)
dd['key1'].append('value1')
print(dd)  # defaultdict(<class 'list'>, {'key1': ['value1']})
```

### Module 9: Web Development with Flask
**Duration: 4-5 hours**

#### 9.1 Flask Basics

**Simple Flask Application:**
```python
# app.py
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route('/')
def home():
    return '<h1>Hello, Flask!</h1>'

@app.route('/about')
def about():
    return '<h1>About Page</h1>'

@app.route('/user/<name>')
def user_profile(name):
    return f'<h1>Welcome, {name}!</h1>'

@app.route('/user/<int:user_id>')
def user_by_id(user_id):
    return f'<h1>User ID: {user_id}</h1>'

if __name__ == '__main__':
    app.run(debug=True)
```

#### 9.2 Templates and Forms

**HTML Templates:**
```html
<!-- templates/base.html -->
<!DOCTYPE html>
<html>
<head>
    <title>{% block title %}My Flask App{% endblock %}</title>
</head>
<body>
    <nav>
        <a href="/">Home</a>
        <a href="/about">About</a>
    </nav>
    <main>
        {% block content %}{% endblock %}
    </main>
</body>
</html>

<!-- templates/index.html -->
{% extends "base.html" %}

{% block title %}Home - My Flask App{% endblock %}

{% block content %}
<h1>Welcome to My Flask App</h1>
<p>Hello, {{ name }}!</p>
<ul>
{% for item in items %}
    <li>{{ item }}</li>
{% endfor %}
</ul>
{% endblock %}
```

**Flask with Templates:**
```python
from flask import Flask, render_template, request, redirect, url_for

app = Flask(__name__)

@app.route('/')
def index():
    name = "World"
    items = ["Python", "Flask", "Web Development"]
    return render_template('index.html', name=name, items=items)

@app.route('/contact', methods=['GET', 'POST'])
def contact():
    if request.method == 'POST':
        name = request.form['name']
        email = request.form['email']
        message = request.form['message']
        
        # Process the form data (save to database, send email, etc.)
        print(f"Name: {name}, Email: {email}, Message: {message}")
        
        return redirect(url_for('thank_you'))
    
    return render_template('contact.html')

@app.route('/thank-you')
def thank_you():
    return '<h1>Thank you for your message!</h1>'

# API endpoint
@app.route('/api/users')
def get_users():
    users = [
        {"id": 1, "name": "Alice", "email": "alice@example.com"},
        {"id": 2, "name": "Bob", "email": "bob@example.com"}
    ]
    return jsonify(users)
```

#### 9.3 Database Integration

**Flask with SQLite:**
```python
import sqlite3
from flask import Flask, render_template, request, redirect, url_for, g

app = Flask(__name__)
app.config['DATABASE'] = 'blog.db'

def get_db():
    if 'db' not in g:
        g.db = sqlite3.connect(app.config['DATABASE'])
        g.db.row_factory = sqlite3.Row
    return g.db

def close_db(error):
    db = g.pop('db', None)
    if db is not None:
        db.close()

def init_db():
    with app.app_context():
        db = get_db()
        db.execute('''
            CREATE TABLE IF NOT EXISTS posts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                content TEXT NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ''')
        db.commit()

@app.teardown_appcontext
def close_db(error):
    close_db(error)

@app.route('/')
def index():
    db = get_db()
    posts = db.execute(
        'SELECT * FROM posts ORDER BY created_at DESC'
    ).fetchall()
    return render_template('blog/index.html', posts=posts)

@app.route('/create', methods=['GET', 'POST'])
def create_post():
    if request.method == 'POST':
        title = request.form['title']
        content = request.form['content']
        
        db = get_db()
        db.execute(
            'INSERT INTO posts (title, content) VALUES (?, ?)',
            (title, content)
        )
        db.commit()
        
        return redirect(url_for('index'))
    
    return render_template('blog/create.html')

if __name__ == '__main__':
    init_db()
    app.run(debug=True)
```

### Module 10: Data Science Basics
**Duration: 4-5 hours**

#### 10.1 NumPy

**NumPy Arrays:**
```python
import numpy as np

# Creating arrays
arr1 = np.array([1, 2, 3, 4, 5])
arr2 = np.array([[1, 2, 3], [4, 5, 6]])
zeros = np.zeros((3, 4))
ones = np.ones((2, 3))
range_arr = np.arange(0, 10, 2)  # [0, 2, 4, 6, 8]
linspace = np.linspace(0, 1, 5)  # [0, 0.25, 0.5, 0.75, 1]

# Array operations
arr = np.array([1, 2, 3, 4, 5])
print(arr + 10)         # [11, 12, 13, 14, 15]
print(arr * 2)          # [2, 4, 6, 8, 10]
print(np.sqrt(arr))     # [1, 1.414, 1.732, 2, 2.236]

# Array indexing and slicing
matrix = np.array([[1, 2, 3], [4, 5, 6], [7, 8, 9]])
print(matrix[0, 1])     # 2
print(matrix[:, 1])     # [2, 5, 8] (second column)
print(matrix[1, :])     # [4, 5, 6] (second row)

# Statistical operations
data = np.array([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])
print(np.mean(data))    # 5.5
print(np.median(data))  # 5.5
print(np.std(data))     # 2.872
print(np.max(data))     # 10
print(np.min(data))     # 1
```

#### 10.2 Pandas

**DataFrames and Series:**
```python
import pandas as pd

# Creating DataFrames
data = {
    'Name': ['Alice', 'Bob', 'Charlie', 'Diana'],
    'Age': [25, 30, 35, 28],
    'City': ['New York', 'San Francisco', 'Chicago', 'Boston'],
    'Salary': [70000, 80000, 90000, 75000]
}

df = pd.DataFrame(data)
print(df)

# Basic operations
print(df.head())        # First 5 rows
print(df.info())        # DataFrame info
print(df.describe())    # Statistical summary

# Selecting data
print(df['Name'])       # Select column
print(df[['Name', 'Age']])  # Select multiple columns
print(df.loc[0])        # Select row by label
print(df.iloc[0:2])     # Select rows by position

# Filtering data
young_people = df[df['Age'] < 30]
high_earners = df[df['Salary'] > 75000]
ny_people = df[df['City'] == 'New York']

# Adding new columns
df['Age_Group'] = df['Age'].apply(lambda x: 'Young' if x < 30 else 'Adult')
df['Salary_K'] = df['Salary'] / 1000

# Grouping and aggregation
age_groups = df.groupby('Age_Group')['Salary'].mean()
print(age_groups)

# Reading and writing files
df.to_csv('employees.csv', index=False)
df_from_csv = pd.read_csv('employees.csv')

# Handling missing data
df_with_na = df.copy()
df_with_na.loc[1, 'Salary'] = None

print(df_with_na.isnull().sum())    # Count null values
df_filled = df_with_na.fillna(df_with_na['Salary'].mean())
df_dropped = df_with_na.dropna()
```

#### 10.3 Matplotlib

**Basic Plotting:**
```python
import matplotlib.pyplot as plt
import numpy as np

# Line plot
x = np.linspace(0, 10, 100)
y = np.sin(x)

plt.figure(figsize=(10, 6))
plt.plot(x, y, label='sin(x)')
plt.plot(x, np.cos(x), label='cos(x)')
plt.xlabel('x')
plt.ylabel('y')
plt.title('Trigonometric Functions')
plt.legend()
plt.grid(True)
plt.show()

# Bar plot
categories = ['A', 'B', 'C', 'D']
values = [23, 45, 56, 78]

plt.figure(figsize=(8, 6))
plt.bar(categories, values, color=['red', 'green', 'blue', 'orange'])
plt.xlabel('Categories')
plt.ylabel('Values')
plt.title('Bar Chart Example')
plt.show()

# Histogram
data = np.random.normal(100, 15, 1000)

plt.figure(figsize=(8, 6))
plt.hist(data, bins=30, alpha=0.7, color='skyblue', edgecolor='black')
plt.xlabel('Value')
plt.ylabel('Frequency')
plt.title('Histogram Example')
plt.show()

# Scatter plot
x = np.random.randn(100)
y = 2 * x + np.random.randn(100)

plt.figure(figsize=(8, 6))
plt.scatter(x, y, alpha=0.6)
plt.xlabel('X values')
plt.ylabel('Y values')
plt.title('Scatter Plot Example')
plt.show()
```

### 🎯 Practical Projects

#### Project 1: Personal Expense Tracker
Create a command-line application to track personal expenses.

**Features:**
- Add/remove expenses
- Categorize expenses
- Generate monthly reports
- Save data to JSON file
- Basic data visualization

#### Project 2: Web-based Todo Application
Build a web application using Flask for managing tasks.

**Features:**
- Add/edit/delete tasks
- Mark tasks as complete
- Filter tasks by status
- User authentication
- SQLite database storage

#### Project 3: Data Analysis Project
Analyze a real dataset using pandas and matplotlib.

**Requirements:**
- Load data from CSV
- Clean and preprocess data
- Perform statistical analysis
- Create visualizations
- Generate insights report

### 🔧 Best Practices and Tips

#### Code Style and PEP 8
```python
# Good practices
def calculate_area(length, width):
    """Calculate the area of a rectangle."""
    return length * width

# Use meaningful variable names
user_age = 25
total_price = 199.99

# Use list comprehensions when appropriate
squares = [x**2 for x in range(10)]

# Use f-strings for formatting
name = "Alice"
age = 25
message = f"Hello, {name}! You are {age} years old."

# Handle exceptions appropriately
try:
    result = 10 / user_input
except ZeroDivisionError:
    print("Cannot divide by zero")
except ValueError:
    print("Invalid input")
```

#### Testing Your Code
```python
# unittest example
import unittest

def add(a, b):
    return a + b

def divide(a, b):
    if b == 0:
        raise ValueError("Cannot divide by zero")
    return a / b

class TestMathFunctions(unittest.TestCase):
    def test_add(self):
        self.assertEqual(add(2, 3), 5)
        self.assertEqual(add(-1, 1), 0)
    
    def test_divide(self):
        self.assertEqual(divide(10, 2), 5)
        with self.assertRaises(ValueError):
            divide(10, 0)

if __name__ == '__main__':
    unittest.main()
```

### 📖 Additional Resources

#### Official Documentation
- [Python Documentation](https://docs.python.org/3/)
- [Python Tutorial](https://docs.python.org/3/tutorial/)
- [Python Package Index (PyPI)](https://pypi.org/)

#### Books
- "Automate the Boring Stuff with Python" by Al Sweigart
- "Python Crash Course" by Eric Matthes
- "Effective Python" by Brett Slatkin
- "Fluent Python" by Luciano Ramalho

#### Online Resources
- [Real Python](https://realpython.com/)
- [Python.org Tutorial](https://docs.python.org/3/tutorial/)
- [Codecademy Python Course](https://www.codecademy.com/learn/learn-python-3)
- [Python Challenge](http://www.pythonchallenge.com/)

### ✅ Course Completion Checklist

- [ ] Install Python and set up development environment
- [ ] Master basic syntax and data types
- [ ] Understand control structures and functions
- [ ] Work with data structures (lists, dicts, sets)
- [ ] Learn object-oriented programming concepts
- [ ] Handle files and exceptions properly
- [ ] Create and use modules and packages
- [ ] Build a web application with Flask
- [ ] Perform basic data analysis with pandas
- [ ] Complete all practical projects
- [ ] Write tests for your code
- [ ] Follow Python best practices

**Congratulations!** 🎉 You've completed the Python course! You now have a solid foundation in Python programming and can build various types of applications.

### 🚀 Next Steps

- Explore advanced Python topics (decorators, metaclasses, async programming)
- Learn web frameworks (Django, FastAPI)
- Study data science libraries (scikit-learn, TensorFlow, PyTorch)
- Contribute to open-source Python projects
- Build portfolio projects
- Consider Python certifications
- Explore specific domains (AI/ML, web scraping, automation)
