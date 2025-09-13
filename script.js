// Base User class
class LMSUser {
  getRole() {
    return "I am a generic LMS user.";
  }
}

// Concrete classes
class Student extends LMSUser {
  getRole() {
    return "I am a Student. I can enroll in courses.";
  }
}

class Teacher extends LMSUser {
  getRole() {
    return "I am a Teacher. I can teach courses.";
  }
}

class Admin extends LMSUser {
  getRole() {
    return "I am an Admin. I manage the LMS platform.";
  }
}

// Factory Method
class LMSUserFactory {
  static createUser(type) {
    switch(type) {
      case "Student": return new Student();
      case "Teacher": return new Teacher();
      case "Admin": return new Admin();
      default: throw new Error("Unknown user type");
    }
  }
}

// Client code
function createUser() {
  const type = document.getElementById("userType").value;
  const user = LMSUserFactory.createUser(type);
  document.getElementById("output").innerText = user.getRole();
}
