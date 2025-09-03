# 🧪 מדריך מקיף לבדיקות תוכנה

ברוכים הבאים לקורס הבדיקות המקיף! קורס זה ילמד אותך את כל מה שצריך לדעת על בדיקות תוכנה, מיסודות ועד טכניקות מתקדמות.

## 📋 סקירת הקורס

בדיקות תוכנה הן חלק חיוני מתהליך הפיתוח. קורס זה יכסה את כל סוגי הבדיקות, כלים וטכניקות מתקדמות.

### 🎯 מה תלמד:
- יסודות בדיקות תוכנה ואסטרטגיות
- בדיקות יחידה (Unit Tests)
- בדיקות אינטגרציה ו-E2E
- Test-Driven Development (TDD)
- Behavior-Driven Development (BDD)
- בדיקות אוטומטיות ו-CI/CD
- כלי בדיקה מתקדמים
- בדיקות ביצועים ואבטחה

## 🚀 דרישות מוקדמות

- ידע בסיסי בתכנות (Python/JavaScript/Java)
- הבנה של מחזור חיי פיתוח תוכנה
- היכרות עם Git ו-GitHub

## 📚 מודולי הקורס

### 🎯 מודול 1: יסודות בדיקות תוכנה
**משך זמן: 3-4 שעות**

#### מה זה בדיקות תוכנה?
בדיקות תוכנה הן תהליך של אימות ותיקוף שהתוכנה עובדת כפי שצריך ועונה על הדרישות.

**סוגי בדיקות:**
- **בדיקות פונקציונליות**: בודקות שהפונקציונליות עובדת
- **בדיקות לא פונקציונליות**: ביצועים, אבטחה, נוחות שימוש
- **בדיקות ידניות**: מבוצעות על ידי בודק אנושי
- **בדיקות אוטומטיות**: מבוצעות על ידי כלים וסקריפטים

**פירמידת הבדיקות:**
```
        /\
       /  \    E2E Tests (מעט)
      /    \   
     /______\  Integration Tests (בינוני)
    /        \ 
   /__________\ Unit Tests (הרבה)
```

#### למה בדיקות חשובות?
- **איכות**: מבטיחות שהקוד עובד כמו שצריך
- **אמינות**: מפחיתות את הסיכון לבאגים בייצור
- **תחזוקה**: מקלות על שינויים ושיפורים
- **תיעוד**: מתארות איך הקוד אמור לעבוד

### 🔬 מודול 2: בדיקות יחידה (Unit Tests)
**משך זמן: 4-5 שעות**

#### מה זה בדיקת יחידה?
בדיקת יחידה בודקת חלק קטן ומבודד מהקוד (פונקציה, מתודה, מחלקה).

**עקרונות בסיסיים:**
- **FIRST**: Fast, Independent, Repeatable, Self-validating, Timely
- **AAA**: Arrange, Act, Assert
- **בידוד**: כל בדיקה עצמאית ולא תלויה באחרות

#### דוגמה ב-Python עם pytest:
```python
# calculator.py
def add(a, b):
    return a + b

def divide(a, b):
    if b == 0:
        raise ValueError("Cannot divide by zero")
    return a / b

# test_calculator.py
import pytest
from calculator import add, divide

def test_add_positive_numbers():
    # Arrange
    a, b = 2, 3
    
    # Act
    result = add(a, b)
    
    # Assert
    assert result == 5

def test_add_negative_numbers():
    assert add(-1, -1) == -2

def test_divide_normal():
    assert divide(10, 2) == 5

def test_divide_by_zero():
    with pytest.raises(ValueError):
        divide(10, 0)
```

#### דוגמה ב-JavaScript עם Jest:
```javascript
// calculator.js
function add(a, b) {
    return a + b;
}

function multiply(a, b) {
    return a * b;
}

module.exports = { add, multiply };

// calculator.test.js
const { add, multiply } = require('./calculator');

describe('Calculator', () => {
    test('should add two positive numbers', () => {
        expect(add(2, 3)).toBe(5);
    });

    test('should add negative numbers', () => {
        expect(add(-1, -1)).toBe(-2);
    });

    test('should multiply two numbers', () => {
        expect(multiply(3, 4)).toBe(12);
    });
});
```

### 🔗 מודול 3: בדיקות אינטגרציה
**משך זמן: 3-4 שעות**

#### מה זה בדיקות אינטגרציה?
בדיקות שבודקות איך רכיבים שונים עובדים יחד.

**סוגי אינטגרציה:**
- **Big Bang**: כל הרכיבים מחוברים בבת אחת
- **Top-down**: מלמעלה למטה
- **Bottom-up**: מלמטה למעלה
- **Sandwich**: שילוב של שני הגישות

#### דוגמה - בדיקת API:
```python
import requests
import pytest

class TestUserAPI:
    base_url = "http://localhost:3000/api"
    
    def test_create_user(self):
        user_data = {
            "name": "John Doe",
            "email": "john@example.com"
        }
        
        response = requests.post(f"{self.base_url}/users", json=user_data)
        
        assert response.status_code == 201
        assert response.json()["name"] == "John Doe"
        assert "id" in response.json()
    
    def test_get_user(self):
        # יצירת משתמש קודם
        user_data = {"name": "Jane Doe", "email": "jane@example.com"}
        create_response = requests.post(f"{self.base_url}/users", json=user_data)
        user_id = create_response.json()["id"]
        
        # בדיקת קבלת המשתמש
        response = requests.get(f"{self.base_url}/users/{user_id}")
        
        assert response.status_code == 200
        assert response.json()["name"] == "Jane Doe"
```

### 🎭 מודול 4: Test-Driven Development (TDD)
**משך זמן: 4-5 שעות**

#### מה זה TDD?
גישת פיתוח שבה כותבים בדיקות לפני הקוד עצמו.

**מחזור TDD (Red-Green-Refactor):**
1. **Red**: כתיבת בדיקה שנכשלת
2. **Green**: כתיבת הקוד המינימלי שיעביר את הבדיקה
3. **Refactor**: שיפור הקוד תוך שמירה על הבדיקות

#### דוגמה - פיתוח מחלקת BankAccount:
```python
# שלב 1: כתיבת הבדיקה הראשונה (Red)
import pytest
from bank_account import BankAccount

def test_new_account_has_zero_balance():
    account = BankAccount()
    assert account.get_balance() == 0

# שלב 2: כתיבת הקוד המינימלי (Green)
class BankAccount:
    def __init__(self):
        self._balance = 0
    
    def get_balance(self):
        return self._balance

# שלב 3: בדיקה נוספת (Red)
def test_deposit_increases_balance():
    account = BankAccount()
    account.deposit(100)
    assert account.get_balance() == 100

# שלב 4: הרחבת הקוד (Green)
class BankAccount:
    def __init__(self):
        self._balance = 0
    
    def get_balance(self):
        return self._balance
    
    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("Amount must be positive")
        self._balance += amount

# שלב 5: בדיקות נוספות
def test_withdraw_decreases_balance():
    account = BankAccount()
    account.deposit(100)
    account.withdraw(30)
    assert account.get_balance() == 70

def test_withdraw_more_than_balance_raises_error():
    account = BankAccount()
    account.deposit(50)
    
    with pytest.raises(ValueError):
        account.withdraw(100)
```

### 🎪 מודול 5: Behavior-Driven Development (BDD)
**משך זמן: 3-4 שעות**

#### מה זה BDD?
גישה שמתמקדת בהתנהגות הרצויה של המערכת מנקודת מבט המשתמש.

#### Gherkin Syntax:
```gherkin
Feature: User Authentication
  As a user
  I want to log in to my account
  So that I can access my personal information

  Scenario: Successful login with valid credentials
    Given I am on the login page
    When I enter valid username and password
    And I click the login button
    Then I should be redirected to the dashboard
    And I should see a welcome message

  Scenario: Failed login with invalid credentials
    Given I am on the login page
    When I enter invalid username or password
    And I click the login button
    Then I should see an error message
    And I should remain on the login page
```

#### דוגמה עם Behave (Python):
```python
# features/steps/login_steps.py
from behave import given, when, then
from selenium import webdriver

@given('I am on the login page')
def step_on_login_page(context):
    context.driver = webdriver.Chrome()
    context.driver.get('http://localhost:3000/login')

@when('I enter valid username and password')
def step_enter_valid_credentials(context):
    username_field = context.driver.find_element_by_id('username')
    password_field = context.driver.find_element_by_id('password')
    
    username_field.send_keys('testuser@example.com')
    password_field.send_keys('password123')

@when('I click the login button')
def step_click_login(context):
    login_button = context.driver.find_element_by_id('login-btn')
    login_button.click()

@then('I should be redirected to the dashboard')
def step_check_redirect(context):
    assert '/dashboard' in context.driver.current_url
```

### 🌐 מודול 6: בדיקות End-to-End (E2E)
**משך זמן: 4-5 שעות**

#### מה זה בדיקות E2E?
בדיקות שמדמות משתמש אמיתי ובודקות את כל המערכת מקצה לקצה.

#### דוגמה עם Cypress:
```javascript
// cypress/integration/user_journey.spec.js
describe('User Journey', () => {
    beforeEach(() => {
        cy.visit('/');
    });

    it('should allow user to register, login and view profile', () => {
        // הרשמה
        cy.get('[data-cy=register-btn]').click();
        cy.get('[data-cy=first-name]').type('John');
        cy.get('[data-cy=last-name]').type('Doe');
        cy.get('[data-cy=email]').type('john@example.com');
        cy.get('[data-cy=password]').type('password123');
        cy.get('[data-cy=submit-register]').click();

        // וידוא הצלחת ההרשמה
        cy.url().should('include', '/dashboard');
        cy.contains('ברוך הבא, John!');

        // ניווט לפרופיל
        cy.get('[data-cy=profile-link]').click();
        cy.url().should('include', '/profile');
        
        // בדיקת נתוני הפרופיל
        cy.get('[data-cy=profile-name]').should('contain', 'John Doe');
        cy.get('[data-cy=profile-email]').should('contain', 'john@example.com');
    });

    it('should handle login errors gracefully', () => {
        cy.get('[data-cy=login-btn]').click();
        cy.get('[data-cy=email]').type('wrong@example.com');
        cy.get('[data-cy=password]').type('wrongpassword');
        cy.get('[data-cy=submit-login]').click();

        cy.get('[data-cy=error-message]').should('be.visible');
        cy.get('[data-cy=error-message]').should('contain', 'שגיאה בהתחברות');
    });
});
```

### ⚡ מודול 7: בדיקות ביצועים
**משך זמן: 3-4 שעות**

#### סוגי בדיקות ביצועים:
- **Load Testing**: בדיקה בעומס רגיל
- **Stress Testing**: בדיקה בעומס גבוה
- **Volume Testing**: בדיקה עם כמות גדולה של נתונים
- **Spike Testing**: בדיקה עם עליות פתאומיות בעומס

#### דוגמה עם Artillery.js:
```yaml
# load-test.yml
config:
  target: 'http://localhost:3000'
  phases:
    - duration: 60
      arrivalRate: 5
      name: "Warm up"
    - duration: 120
      arrivalRate: 10
      name: "Normal load"
    - duration: 60
      arrivalRate: 20
      name: "High load"

scenarios:
  - name: "User registration and login"
    weight: 70
    flow:
      - post:
          url: "/api/auth/register"
          json:
            firstName: "Test"
            lastName: "User"
            email: "test{{ $randomNumber() }}@example.com"
            password: "password123"
      - post:
          url: "/api/auth/login"
          json:
            email: "{{ email }}"
            password: "password123"
  
  - name: "Browse courses"
    weight: 30
    flow:
      - get:
          url: "/api/courses/docker"
      - get:
          url: "/api/courses/python"
      - get:
          url: "/api/progress"
```

### 🛡️ מודול 8: בדיקות אבטחה
**משך זמן: 3-4 שעות**

#### סוגי בדיקות אבטחה:
- **SQL Injection**: בדיקת חולשות בשאילתות
- **XSS**: Cross-Site Scripting
- **CSRF**: Cross-Site Request Forgery
- **Authentication**: בדיקת מנגנוני אימות
- **Authorization**: בדיקת הרשאות

#### דוגמה - בדיקת SQL Injection:
```python
import requests
import pytest

class TestSecurityVulnerabilities:
    base_url = "http://localhost:3000"
    
    def test_sql_injection_in_login(self):
        # ניסיון SQL injection
        malicious_payload = {
            "email": "admin@example.com' OR '1'='1",
            "password": "anything"
        }
        
        response = requests.post(f"{self.base_url}/api/auth/login", 
                               json=malicious_payload)
        
        # הבדיקה צריכה להיכשל - לא להתחבר
        assert response.status_code == 401
        assert "Invalid email or password" in response.json().get("error", "")
    
    def test_xss_in_user_input(self):
        # ניסיון XSS
        xss_payload = {
            "firstName": "<script>alert('XSS')</script>",
            "lastName": "Test",
            "email": "xss@example.com",
            "password": "password123"
        }
        
        response = requests.post(f"{self.base_url}/api/auth/register", 
                               json=xss_payload)
        
        if response.status_code == 201:
            # בדיקה שהתוכן מוחזר מנוקה
            user_data = response.json()["user"]
            assert "<script>" not in user_data["firstName"]
```

### 🤖 מודול 9: בדיקות אוטומטיות ב-CI/CD
**משך זמן: 4-5 שעות**

#### GitHub Actions לבדיקות:
```yaml
# .github/workflows/test.yml
name: Tests

on:
  push:
    branches: [ main, develop ]
  pull_request:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    
    services:
      mysql:
        image: mysql:8.0
        env:
          MYSQL_ROOT_PASSWORD: root
          MYSQL_DATABASE: test_db
        ports:
          - 3306:3306
        options: >-
          --health-cmd="mysqladmin ping"
          --health-interval=10s
          --health-timeout=5s
          --health-retries=3

    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        cache: 'npm'
    
    - name: Install dependencies
      run: npm ci
    
    - name: Run unit tests
      run: npm run test:unit
    
    - name: Run integration tests
      run: npm run test:integration
      env:
        DB_HOST: localhost
        DB_PORT: 3306
        DB_NAME: test_db
        DB_USER: root
        DB_PASSWORD: root
    
    - name: Run E2E tests
      run: |
        npm run start:test &
        npm run test:e2e
    
    - name: Upload test results
      uses: actions/upload-artifact@v3
      if: always()
      with:
        name: test-results
        path: |
          coverage/
          test-results/
    
    - name: Comment PR with test results
      if: github.event_name == 'pull_request'
      uses: actions/github-script@v6
      with:
        script: |
          const fs = require('fs');
          const coverage = JSON.parse(fs.readFileSync('coverage/coverage-summary.json'));
          const comment = `
          ## 📊 Test Results
          
          - **Coverage**: ${coverage.total.lines.pct}%
          - **Tests Passed**: ✅
          - **Build Status**: Success
          `;
          
          github.rest.issues.createComment({
            issue_number: context.issue.number,
            owner: context.repo.owner,
            repo: context.repo.repo,
            body: comment
          });
```

### 📊 מודול 10: כלי בדיקה מתקדמים
**משך זמן: 3-4 שעות**

#### כלים פופולריים:

**JavaScript/Node.js:**
- **Jest**: Framework בדיקות מקיף
- **Mocha + Chai**: Framework גמיש
- **Cypress**: E2E testing
- **Playwright**: Cross-browser testing
- **Storybook**: Component testing

**Python:**
- **pytest**: Framework בדיקות מתקדם
- **unittest**: Built-in testing framework
- **Selenium**: Web automation
- **requests-mock**: API mocking
- **factory_boy**: Test data generation

#### דוגמה - Mocking עם Jest:
```javascript
// userService.js
const axios = require('axios');

class UserService {
    async getUser(id) {
        const response = await axios.get(`/api/users/${id}`);
        return response.data;
    }
    
    async createUser(userData) {
        const response = await axios.post('/api/users', userData);
        return response.data;
    }
}

module.exports = UserService;

// userService.test.js
const axios = require('axios');
const UserService = require('./userService');

jest.mock('axios');
const mockedAxios = axios;

describe('UserService', () => {
    let userService;
    
    beforeEach(() => {
        userService = new UserService();
        jest.clearAllMocks();
    });
    
    test('should get user by id', async () => {
        const userData = { id: 1, name: 'John Doe', email: 'john@example.com' };
        mockedAxios.get.mockResolvedValue({ data: userData });
        
        const result = await userService.getUser(1);
        
        expect(mockedAxios.get).toHaveBeenCalledWith('/api/users/1');
        expect(result).toEqual(userData);
    });
    
    test('should create user', async () => {
        const newUser = { name: 'Jane Doe', email: 'jane@example.com' };
        const createdUser = { id: 2, ...newUser };
        mockedAxios.post.mockResolvedValue({ data: createdUser });
        
        const result = await userService.createUser(newUser);
        
        expect(mockedAxios.post).toHaveBeenCalledWith('/api/users', newUser);
        expect(result).toEqual(createdUser);
    });
});
```

## 🎯 פרויקטים מעשיים

### פרויקט 1: מערכת בדיקות לאפליקציית Todo
- יצירת בדיקות יחידה לכל הפונקציות
- בדיקות אינטגרציה ל-API
- בדיקות E2E לממשק המשתמש
- הקמת CI/CD pipeline

### פרויקט 2: בדיקות לאתר E-commerce
- בדיקות ביצועים לעמוד הבית
- בדיקות אבטחה לתהליך התשלום
- בדיקות נגישות
- בדיקות cross-browser

### פרויקט 3: מערכת בדיקות מתקדמת
- TDD לפיתוח API חדש
- BDD לתהליכי עסק מורכבים
- Visual regression testing
- Chaos engineering tests

## 📈 מטריקות ודוחות

### מטריקות חשובות:
- **Code Coverage**: אחוז הקוד שנבדק
- **Test Pass Rate**: אחוז הבדיקות שעוברות
- **Test Execution Time**: זמן ריצת הבדיקות
- **Defect Detection Rate**: יעילות בגילוי באגים

### כלי דוחות:
```javascript
// Jest configuration for coverage
module.exports = {
    collectCoverage: true,
    coverageDirectory: "coverage",
    coverageReporters: ["text", "lcov", "html"],
    coverageThreshold: {
        global: {
            branches: 80,
            functions: 80,
            lines: 80,
            statements: 80
        }
    }
};
```

## ✅ רשימת בדיקה להשלמת הקורס

- [ ] הבנת עקרונות בדיקות תוכנה
- [ ] כתיבת בדיקות יחידה יעילות
- [ ] יישום TDD בפרויקט אמיתי
- [ ] יצירת בדיקות אינטגרציה
- [ ] פיתוח בדיקות E2E
- [ ] הקמת pipeline בדיקות אוטומטיות
- [ ] בדיקות ביצועים ואבטחה
- [ ] עבודה עם כלי בדיקה מתקדמים
- [ ] השלמת כל הפרויקטים המעשיים

**מזל טוב!** 🎉 השלמת את קורס הבדיקות! כעת אתה יודע ליצור מערכות בדיקה מקיפות ולהבטיח איכות קוד גבוהה.

## 🚀 הצעדים הבאים

- למד על Test Automation frameworks מתקדמים
- התמחה בבדיקות מערכות מבוזרות
- חקור AI ו-ML בבדיקות תוכנה
- התרום לפרויקטי בדיקות בקוד פתוח
- השג הסמכות בבדיקות תוכנה

---

**בהצלחה בבדיקות!** 🧪

הפוך למומחה בדיקות ותבטיח איכות מעולה בכל פרויקט!
