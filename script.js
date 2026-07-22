// Library Book Array
let books = [];
let logs = [];
let studentHistory = [];

// Load 200 Books Automatically
books = [
  { id: 1, accessNo: "CS001", name: "Distributed Systems", author: "George Coulouris,Jean Dollimore", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 2, accessNo: "CS002", name: "A Textbook of Electrical Technology- Vol-II", author: "B.L Thereja,A.K. Thereja", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" "},
  { id: 3, accessNo: "CS003", name: "Digital Design", author: "M.Moris Mano,Michael D.Ciletti", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" "},
  { id: 4, accessNo: "CS004", name: "Digital Design", author: "M.Moris Mano,Michael D.Ciletti", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 5, accessNo: "CS005", name: "Digital Design", author: "M.Moris Mano,Michael D.Ciletti", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 6, accessNo: "CS006", name: "Digital Design", author: "M.Moris Mano,Michael D.Ciletti", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 7, accessNo: "CS007", name: "Digital Design", author: "M.Moris Mano,Michael D.Ciletti", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 8, accessNo: "CS008", name: "Digital Design", author: "M.Moris Mano,Michael D.Ciletti", status: "Available",issuedTo: " " ,issueDate:" ",dueDate:" "},
  { id: 9, accessNo: "CS009", name: "Digital Design", author: "M.Moris Mano,Michael D.Ciletti", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 10, accessNo: "CS010", name: "Digital Design", author: "M.Moris Mano,Michael D.Ciletti", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 11, accessNo: "CS011", name: "Digital Design", author: "M.Moris Mano,Michael D.Ciletti", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 12, accessNo: "CS012", name: "Digital Design", author: "M.Moris Mano", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 13, accessNo: "CS013", name: "Digital Design", author: "M.Moris Mano,Michael D.Ciletti", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 14, accessNo: "CS014", name: "Digital Design", author: "M.Moris Mano,Michael D.Ciletti", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 15, accessNo: "CS015", name: "Operating Systems", author: "H. M. Deitel", status: "Available",issuedTo: "",issueDate:" ",dueDate:" " },
  { id: 16, accessNo: "CS016", name: "Operating Systems", author: "H. M. Deitel", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 17, accessNo: "CS017", name: "A Textbook of Electrical Technology (Vol – I)", author: "B.L. Thereja,A.K. Thereja", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 18, accessNo: "CS018", name: "Operating Systems", author: "Sibsankar Haldar,Alex. A. Aravind", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 19, accessNo: "CS019", name: "Programming with ANSI C++", author: "Bhushan Trivedi", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 20, accessNo: "CS020", name: "Programming with ANSI C++", author: "Bhushan Trivedi", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 21, accessNo: "CS021", name: "Programming with ANSI C++", author: "Bhushan Trivedi", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 22, accessNo: "CS022", name: "Programming with ANSI C++", author: "Bhushan Trivedi", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 23, accessNo: "CS023", name: "Digital Design", author: "M.Moris Mano", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 24, accessNo: "CS024", name: "Computer Architecture and Logic Design", author: "Thomas C.Bartee", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" "},
  { id: 25, accessNo: "CS025", name: "Computer Organization", author: "Carl Hamacher, Zvono Vranesic, Safwat Zaky", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 26, accessNo: "CS026", name: "Computer Organization", author: "Carl Hamacher, Zvono Vranesic, Safwat Zaky", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 27, accessNo: "CS027", name: "Computer Architecture and Logic Design", author: "Thomas C.Bartee", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" "},
  { id: 28, accessNo: "CS028", name: "Computer Organization", author: "Carl Hamacher, Zvono Vranesic, Safwat Zaky", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 29, accessNo: "CS029", name: "Computer Organization", author: "Carl Hamacher, Zvono Vranesic, Safwat Zaky", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 30, accessNo: "CS030", name: "Computer Architecture and Organization", author: "John P. Hayes", status: "Available",issuedTo: " " ,issueDate:" ",dueDate:" "},
  { id: 31, accessNo: "CS031", name: "Computer Organization & Architecture", author: "A.P. Godse, D.A. Godse", status: "Available",issuedTo: " " ,issueDate:" ",dueDate:" "},
  { id: 32, accessNo: "CS032", name: "Computer Architecture and Organization", author: "John P. Hayes", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 33, accessNo: "CS033", name: "Introduction to Automata Theory, Languages, and Computation", author: "John E. Hopcroft, Rajeev Motwani", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 34, accessNo: "CS034", name: "Introduction to Automata Theory, Languages, and Computation", author: "John E. Hopcroft, Rajeev Motwani", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" "},
  { id: 35, accessNo: "CS035", name: "Introduction to Automata Theory, Languages, and Computation", author: "John E. Hopcroft, Rajeev Motwani", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 36, accessNo: "CS036", name: "Introduction to Automata Theory, Languages, and Computation", author: "John E. Hopcroft, Rajeev Motwani", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 37, accessNo: "CS037", name: "Introduction to Automata Theory, Languages, and Computation", author: "John E. Hopcroft, Rajeev Motwani", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 38, accessNo: "CS038", name: "Introduction to Automata Theory, Languages, and Computation", author: "John E. Hopcroft, Rajeev Motwani", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 39, accessNo: "CS039", name: "Microprocessor Architecture, Programming, and Applications with the 8085", author: "Ramesh Gaonkar", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 40, accessNo: "CS040", name: "Microprocessor Architecture, Programming, and Applications with the 8085", author: "Ramesh Gaonkar", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 41, accessNo: "CS041", name: "Introduction to Automata Theory, Languages, and Computation", author: "John E. Hopcroft, Rajeev Motwani", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 42, accessNo: "CS042", name: "Object Oriented Systems Development", author: "Ali Bahrami", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 43, accessNo: "CS043", name: "Object Oriented Systems Development", author: "Ali Bahrami", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 44, accessNo: "CS044", name: "Object Oriented Systems Development", author: "Ali Bahrami", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 45, accessNo: "CS045", name: "Object Oriented Systems Development", author: "Ali Bahrami", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 46, accessNo: "CS046", name: "Advanced Electronic Communications Systems", author: "Wayne Tomasi", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 47, accessNo: "CS047", name: "Advanced Electronic Communications Systems", author: "Wayne Tomasi", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 48, accessNo: "CS048", name: "Advanced Electronic Communications Systems", author: "Wayne Tomasi", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 49, accessNo: "CS049", name: "Software Engineering", author: "Roger S. Pressman", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 50, accessNo: "CS050", name: "Software Engineering", author: "Roger S. Pressman", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 51, accessNo: "CS051", name: "Software Engineering", author: "Roger S. Pressman", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 52, accessNo: "CS052", name: "Software Engineering", author: "Roger S. Pressman", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 53, accessNo: "CS053", name: "Systems Programming", author: "John J. Donovan", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 54, accessNo: "CS054", name: "Systems Programming", author: "John J. Donovan", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 55, accessNo: "CS055", name: "Systems Programming", author: "John J. Donovan", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 56, accessNo: "CS056", name: "Computer System Architecture", author: "M. Morris Mano", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 57, accessNo: "CS057", name: "Artificial Intelligence", author: "Stuart Russell, Peter Norvig", status: "Available",issuedTo: " " ,issueDate:" ",dueDate:" "},
  { id: 58, accessNo: "CS058", name: "Computer Graphics", author: "Donald Hearn, M. Pauline Baker", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 59, accessNo: "CS059", name: "Engineering Mathematics", author: "P.N. Ramachandran, R. Kumar", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 60, accessNo: "CS060", name: "Engineering Mathematics", author: "P.N. Ramachandran, R. Kumar", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 61, accessNo: "CS061", name: "Engineering Mathematics", author: "P.N. Ramachandran, R. Kumar", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" "},
  { id: 62, accessNo: "CS062", name: "Numerical Methods", author: "N. Subramaniam", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 63, accessNo: "CS063", name: "Numerical Methods", author: "N. Subramaniam", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 64, accessNo: "CS064", name: "Numerical Methods", author: "N. Subramaniam", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 65, accessNo: "CS065", name: "Numerical Methods", author: "N. Subramaniam", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 66, accessNo: "CS066", name: "Artificial Intelligence", author: "Elaine Rich, Kevin Knight", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 67, accessNo: "CS067", name: "Artificial Intelligence", author: "Elaine Rich, Kevin Knight", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 68, accessNo: "CS068", name: "Artificial Intelligence", author: "Elaine Rich, Kevin Knight", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 69, accessNo: "CS069", name: "Artificial Intelligence", author: "Elaine Rich, Kevin Knight", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 70, accessNo: "CS070", name: "Artificial Intelligence", author: "Elaine Rich, Kevin Knight", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 71, accessNo: "CS071", name: "Artificial Intelligence", author: "Elaine Rich, Kevin Knight", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 72, accessNo: "CS072", name: "Artificial Intelligence", author: "Elaine Rich, Kevin Knight", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 73, accessNo: "CS073", name: "Artificial Intelligence", author: "Stuart Russell, Peter Norvig", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 74, accessNo: "CS074", name: "Artificial Intelligence", author: "Stuart Russell, Peter Norvig", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 75, accessNo: "CS075", name: "Artificial Intelligence", author: "Stuart Russell, Peter Norvig", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 76, accessNo: "CS076", name: "Artificial Intelligence", author: "Stuart Russell, Peter Norvig", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 77, accessNo: "CS077", name: "Computer Graphics", author: "Donald Hearn, M. Pauline Baker", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 78, accessNo: "CS078", name: "Computer Graphics", author: "Donald Hearn, M. Pauline Baker", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 79, accessNo: "CS079", name: "Microprocessor Architecture, Programming, and Applications with the 8085", author: "Ramesh Gaonkar", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 80, accessNo: "CS080", name: "Microprocessor Architecture, Programming, and Applications with the 8085", author: "Ramesh Gaonkar", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 81, accessNo: "CS081", name: "Microprocessor Architecture, Programming, and Applications with the 8085", author: "Ramesh Gaonkar", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 82, accessNo: "CS082", name: "Microcomputer Systems: The 8086/8088 Family", author: "Yu-Cheng Liu, Glenn A. Gibson", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 83, accessNo: "CS083", name: "Microprocessors and Microcomputer-Based System Design", author: "Mohamed Rafiquzzaman", status: "Available",issuedTo: " " ,issueDate:" ",dueDate:" "},
  { id: 84, accessNo: "CS084", name: "Microprocessor Architecture, Programming, and Applications with the 8085", author: "Ramesh Gaonkar", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 85, accessNo: "CS085", name: "Essentials of Visual Modeling with UML 2.0", author: "_", status: "Available",issuedTo: " " ,issueDate:" ",dueDate:" "},
  { id: 86, accessNo: "CS086", name: "Essentials of Visual Modeling with UML 2.0", author: "-", status: "Available",issuedTo: " " ,issueDate:" ",dueDate:" "},
  { id: 87, accessNo: "CS087", name: "Essentials of Visual Modeling with UML 2.0", author: "-", status: "Available",issuedTo: " " ,issueDate:" ",dueDate:" "},
  { id: 88, accessNo: "CS088", name: "Essentials of Rational ClearCase UCM v7.0 for Unix", author: "-", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 89, accessNo: "CS089", name: "Essentials of Functional Testing with IBM Rational", author: "-", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 90, accessNo: "CS090", name: "Essentials of IBM Rational Software Architect V7.0", author: "-", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 91, accessNo: "CS091", name: "Essentials of IBM Rational RequisitePro 7.0", author: "-", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 92, accessNo: "CS092", name: "Mastering Object-Oriented Analysis and Design with UML 2.0", author: "-", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 93, accessNo: "CS093", name: "Mastering Object-Oriented Analysis and Design with UML 2.0", author: "-", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 94, accessNo: "CS094", name: "Essentials of Test Management with IBM Rational Test Manager V7.0", author: "-", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 95, accessNo: "CS095", name: "Essentials of IBM Rational Software Architect V7.0", author: "-", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 96, accessNo: "CS096", name: "Essentials of IBM Rational Software Architect V7.0", author: "-", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 97, accessNo: "CS097", name: "The 8051 Microcontroller and Embedded Systems", author: "Muhammad Ali Mazidi, Janice Gillispie Mazidi, Rolin D. McKinlay", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 98, accessNo: "CS098", name: "The 8051 Microcontroller and Embedded Systems", author: "Muhammad Ali Mazidi, Janice Gillispie Mazidi, Rolin D. McKinlay", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 99, accessNo: "CS099", name: "The 8051 Microcontroller and Embedded Systems", author: "Muhammad Ali Mazidi, Janice Gillispie Mazidi, Rolin D. McKinlay", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 100, accessNo: "CS100", name: "The 8051 Microcontroller and Embedded Systems", author: "Muhammad Ali Mazidi, Janice Gillispie Mazidi, Rolin D. McKinlay", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 101, accessNo: "CS101", name: "The 8051 Microcontroller and Embedded Systems", author: "Muhammad Ali Mazidi, Janice Gillispie Mazidi, Rolin D. McKinlay", status: "Available",issuedTo: " " ,issueDate:" ",dueDate:" "},
  { id: 102, accessNo: "CS102", name: "Microprocessors and Interfacing", author: "Douglas V. Hall", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 103, accessNo: "CS103", name: "Microprocessors and Interfacing", author: "Douglas V. Hall", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 104, accessNo: "CS104", name: "Microprocessors and Interfacing", author: "Douglas V. Hall", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 105, accessNo: "CS105", name: "Microprocessors and Interfacing", author: "Douglas V. Hall", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 106, accessNo: "CS106", name: "Theory and Problems of Programming with Pascal", author: "Byron S. Gottfried", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 107, accessNo: "CS107", name: "Theory and Problems of Programming with Pascal", author: "Byron S. Gottfried", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 108, accessNo: "CS108", name: "Computer Graphics", author: "Donald Hearn, M. Pauline Baker", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 109, accessNo: "CS109", name: "Computer Graphics", author: "Donald Hearn, M. Pauline Baker", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 110, accessNo: "CS110", name: "IBM PC and Clones", author: "B. Govindarajalu", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 111, accessNo: "CS111", name: "IBM PC and Clones", author: "B. Govindarajalu", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 112, accessNo: "CS112", name: "IBM PC and Clones", author: "B. Govindarajalu", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 113, accessNo: "CS113", name: "Programming Visual C++", author: "David J. Kruglinski et al.", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 114, accessNo: "CS114", name: "Programming Visual C++", author: "David J. Kruglinski et al.", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 115, accessNo: "CS115", name: "Programming Visual C++", author: "David J. Kruglinski et al.", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 116, accessNo: "CS116", name: "Programming Visual C++", author: "David J. Kruglinski et al.", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 117, accessNo: "CS117", name: "Programming Visual C++", author: "David J. Kruglinski et al.", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 118, accessNo: "CS118", name: "Ethics in Engineering", author: "Mike W. Martin, Roland Schinzinger", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 119, accessNo: "CS119", name: "Ethics in Engineering", author: "Mike W. Martin, Roland Schinzinger", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 120, accessNo: "CS120", name: "Ethics in Engineering", author: "Mike W. Martin, Roland Schinzinger", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 121, accessNo: "CS121", name: "Ethics in Engineering", author: "Mike W. Martin, Roland Schinzinger", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 122, accessNo: "CS122", name: "Digital Computer Electronics", author: "Malvino Brown", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 123, accessNo: "CS123", name: "Database Systems", author: "Peter Rob, Carlos Coronel", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 124, accessNo: "CS124", name: "Database Management Systems", author: "Arun K. Majumdar, Pritimoy Bhattacharya", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 125, accessNo: "CS125", name: "Fundamentals of Database Systems", author: "Elmasri, Navathe", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 126, accessNo: "CS126", name: "Database System Concepts", author: "Abraham Silberschatz, Henry F. Korth, S. Sudarshan", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 127, accessNo: "CS127", name: "Environmental Science and Engineering", author: "Anubha Kaushik, C. P. Kaushik", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 128, accessNo: "CS128", name: "Environmental Science and Engineering", author: "Anubha Kaushik, C. P. Kaushik", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 129, accessNo: "CS129", name: "Environmental Science and Engineering", author: "Anubha Kaushik, C. P. Kaushik", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 130, accessNo: "CS130", name: "Computer Practice - I", author: "V. Ramesh Babu, R. Samyukta", status: "Available",issuedTo: " " ,issueDate:" ",dueDate:" "},
  { id: 131, accessNo: "CS131", name: "Fundamentals of Computing", author: "M. Chandrasekar", status: "Available",issuedTo: " " ,issueDate:" ",dueDate:" "},
  { id: 132, accessNo: "CS132", name: "Fundamentals of Computer and Programming", author: "Meena Vijayabharathi", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 133, accessNo: "CS133", name: "Fundamentals of Computing", author: "T. Jeyapoovan", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 134, accessNo: "CS134", name: "Computer Programming", author: "G. Muneeswari, R. S. Ponmagal", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 135, accessNo: "CS135", name: "Computer Practice - I", author: "R. S. Kumar, V. Evelyn Brindha", status: "Available",issuedTo: " " ,issueDate:" ",dueDate:" "},
  { id: 136, accessNo: "CS136", name: "System Programming", author: "Srimanta Pal", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 137, accessNo: "CS137", name: "Digital Signal Processing", author: "John G. Proakis, Dimitris G. Manolakis", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 138, accessNo: "CS138", name: "Advanced Electronic Communications Systems", author: "Wayne Tomasi", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 139, accessNo: "CS139", name: "Advanced Electronic Communications Systems", author: "Wayne Tomasi", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 140, accessNo: "CS140", name: "The Unix Programming Environment", author: "Brian W. Kernighan, Rob Pike", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 141, accessNo: "CS141", name: "The Unix Programming Environment", author: "Brian W. Kernighan, Rob Pike", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 142, accessNo: "CS142", name: "The Unix Programming Environment", author: "Brian W. Kernighan, Rob Pike", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 143, accessNo: "CS143", name: "Software Quality", author: "Alan C. Gillies", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 144, accessNo: "CS144", name: "Software Quality", author: "Alan C. Gillies", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" "},
  { id: 145, accessNo: "CS145", name: "Transforms and Partial Differential Equations", author: "N. Subramaniam", status: "Available",issuedTo: " " ,issueDate:" ",dueDate:" "},
  { id: 146, accessNo: "CS146", name: "Transforms and Partial Differential Equations", author: "N. Subramaniam", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 147, accessNo: "CS147", name: "Transforms and Partial Differential Equations", author: "N. Subramaniam", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 148, accessNo: "CS148", name: "Transforms and Partial Differential Equations", author: "N. Subramaniam", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 149, accessNo: "CS149", name: "Transforms and Partial Differential Equations", author: "N. Subramaniam", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" " },
  { id: 150, accessNo: "CS150", name: "Transforms and Partial Differential Equations", author: "N. Subramaniam", status: "Available",issuedTo: " ",issueDate:" ",dueDate:" "},
  { id: 151, accessNo: "CS151", name: "Transforms and Partial Differential Equations", author: "N. Subramaniam", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
  { id: 152, accessNo: "CS152", name: "Transforms and Partial Differential Equations", author: "N. Subramaniam", status: "Available", issuedTo: "" ,issueDate:" ",dueDate:" "},
  { id: 153, accessNo: "CS153", name: "Transforms and Partial Differential Equations", author: "N. Subramaniam", status: "Available", issuedTo: "" ,issueDate:" ",dueDate:" "},
  { id: 154, accessNo: "CS154", name: "Transforms and Partial Differential Equations", author: "N. Subramaniam", status: "Available", issuedTo: "" ,issueDate:" ",dueDate:" "},
{ id: 155, accessNo: "CS155", name: "Transforms and Partial Differential Equations", author: "N. Subramaniam", status: "Available", issuedTo: "" ,issueDate:" ",dueDate:" "},
{ id: 156, accessNo: "CS156", name: "Transforms and Partial Differential Equations", author: "N. Subramaniam", status: "Available", issuedTo: "" ,issueDate:" ",dueDate:" "},
{ id: 157, accessNo: "CS157", name: "Transforms and Partial Differential Equations", author: "N. Subramaniam", status: "Available", issuedTo: "" ,issueDate:" ",dueDate:" "},
{ id: 158, accessNo: "CS158", name: "Transforms and Partial Differential Equations", author: "N. Subramaniam", status: "Available", issuedTo: "" ,issueDate:" ",dueDate:" "},
{ id: 159, accessNo: "CS159", name: "Transforms and Partial Differential Equations", author: "N. Subramaniam", status: "Available", issuedTo: "" ,issueDate:" ",dueDate:" "},
{ id: 160, accessNo: "CS160", name: "Transforms and Partial Differential Equations", author: "N. Subramaniam", status: "Available", issuedTo: "" ,issueDate:" ",dueDate:" "},
{ id: 161, accessNo: "CS161", name: "Mobile Computing", author: "Rajkamal", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 162, accessNo: "CS162", name: "Mobile Communications", author: "Jochen Schiller", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 163, accessNo: "CS163", name: "Computer Algorithms", author: "Sara Baase, Allen Van Gelder", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 164, accessNo: "CS164", name: "Design and Analysis of Algorithms", author: "A. A. Puntambekar", status: "Available", issuedTo: "" ,issueDate:" ",dueDate:" "},
{ id: 165, accessNo: "CS165", name: "Fundamentals of Computer Algorithms", author: "Ellis Horowitz, Sartaj Sahni", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 166, accessNo: "CS166", name: "Fundamentals of Computer Algorithms", author: "Ellis Horowitz, Sartaj Sahni", status: "Available", issuedTo: "" ,issueDate:" ",dueDate:" "},
{ id: 167, accessNo: "CS167", name: "Software Engineering Concepts", author: "Richard E. Fairley", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 168, accessNo: "CS168", name: "Digital Signal Processing", author: "John G. Proakis, Dimitris G. Manolakis", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 169, accessNo: "CS169", name: "Digital Signal Processing", author: "John G. Proakis, Dimitris G. Manolakis", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 170, accessNo: "CS170", name: "Digital Signal Processing", author: "John G. Proakis, Dimitris G. Manolakis", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 171, accessNo: "CS171", name: "Total Quality Management", author: "Dale H. Besterfield", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 172, accessNo: "CS172", name: "Total Quality Management", author: "Dale H. Besterfield", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 173, accessNo: "CS173", name: "Total Quality Management", author: "Dale H. Besterfield", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 174, accessNo: "CS174", name: "Total Quality Management", author: "Dale H. Besterfield", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 175, accessNo: "CS175", name: "Total Quality Management", author: "Dale H. Besterfield", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 176, accessNo: "CS176", name: "Total Quality Management", author: "Dale H. Besterfield", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 177, accessNo: "CS177", name: "Total Quality Management", author: "Dale H. Besterfield", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 178, accessNo: "CS178", name: "Essentials of Management", author: "Harold Koontz, Heinz Weihrich", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 179, accessNo: "CS179", name: "Essentials of Management", author: "Harold Koontz, Heinz Weihrich", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 180, accessNo: "CS180", name: "Essentials of Management", author: "Harold Koontz, Heinz Weihrich", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 181, accessNo: "CS181", name: "Essentials of Management", author: "Harold Koontz, Heinz Weihrich", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 182, accessNo: "CS182", name: "Essentials of Management", author: "Harold Koontz, Heinz Weihrich", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 183, accessNo: "CS183", name: "Data and Computer Communications", author: "William Stallings", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 184, accessNo: "CS184", name: "Advanced Microprocessors and Peripherals", author: "A. K. Ray, K. M. Bhurchandi", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 185, accessNo: "CS185", name: "Enterprise Java Beans", author: "Tom Valesky", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 186, accessNo: "CS186", name: "Client/Server Computing", author: "Patrick Smith, Steve Guengerich", status: "Available", issuedTo: "" ,issueDate:" ",dueDate:" "},
{ id: 187, accessNo: "CS187", name: "Client/Server Computing", author: "Patrick Smith, Steve Guengerich", status: "Available", issuedTo: "" ,issueDate:" ",dueDate:" "},
{ id: 188, accessNo: "CS188", name: "Computer Architecture and Parallel Processing", author: "Faye A. Briggs", status: "Available", issuedTo: "" ,issueDate:" ",dueDate:" "},
{ id: 189, accessNo: "CS189", name: "Engineering Mathematics", author: "A. Singaravelu", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 190, accessNo: "CS190", name: "Computer Architecture and Parallel Processing", author: "Faye A. Briggs", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 191, accessNo: "CS191", name: "Numerical Methods", author: "P. Kandasamy, K. Thilagavathy, K. Gunavathy", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 192, accessNo: "CS192", name: "Discrete Event Simulation", author: "Jerry Banks, John S. Carson", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 193, accessNo: "CS193", name: "Advanced Electronic Communication Systems", author: "Wayne Tomasi", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 194, accessNo: "CS194", name: "Enterprise Java Beans", author: "Tom Valesky", status: "Available", issuedTo: "" ,issueDate:" ",dueDate:" "},
{ id: 195, accessNo: "CS195", name: "Digital Signal Processing", author: "John G. Proakis, Dimitris G. Manolakis", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 196, accessNo: "CS196", name: "Digital Logic and Computer Design", author: "M. Morris Mano", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 197, accessNo: "CS197", name: "Digital Signal Processing", author: "P. Ramesh Babu", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 198, accessNo: "CS198", name: "Introduction to Network Security", author: "Neal Krawetz", status: "Available", issuedTo: "" ,issueDate:" ",dueDate:" "},
{ id: 199, accessNo: "CS199", name: "Environmental Science and Engineering", author: "Anubha Kaushik, C. P. Kaushik", status: "Available", issuedTo: "",issueDate:" ",dueDate:" " },
{ id: 200, accessNo: "CS200", name: "Communication Electronics", author: "N. D. Deshpande, D. A. Deshpande, P. K. Rangole", status: "Available", issuedTo: "" ,issueDate:" ",dueDate:" "}
];
//dashboard
function updateDashboard(){

    document.getElementById("totalBooks").innerText = books.length;

    let available = books.filter(book => book.status==="Available").length;

    document.getElementById("availableBooks").innerText = available;

    let issued = books.filter(book => book.status==="Issued").length;

    document.getElementById("issuedBooks").innerText = issued;

    let students = books.filter(book => book.issuedTo && book.issuedTo!="").length;

    document.getElementById("totalStudents").innerText = "";

}
// Display Books
function displayBooks() {
    let table = document.getElementById("bookTable");
    table.innerHTML = "";

    books.forEach(book => {
        table.innerHTML += `
        <tr>
            <td>${book.id}</td>
            <td>${book.accessNo}</td>
            <td>${book.name}</td>
            <td>${book.author}</td>
            <td>
<span class="${book.status === 'Available' ? 'available' : 'issued'}">
${book.status}
</span>
</td>
            <td>${book.issuedTo}</td>
            <td>${book.rollNo || ""}</td>

<td>${book.department || ""}</td>

<td>${book.year || ""}</td>

<td>${book.phone || ""}</td>
            <td>${book.issueDate ||" "}</td>
            <td>${book.dueDate || " "}</td>

        </tr>`;
    });
    updateDashboard();
}

// Add Book
function addBook() {
    let id = Number(document.getElementById("bookId").value);
    let accessNo=document.getElementById("accessNo").value;
    let name = document.getElementById("bookName").value;
    let author = document.getElementById("author").value;

    if (!id || !accessNo || !name || !author) {
        alert("Please fill all fields");
        return;
    }

    books.push({
        id: id,
        accessNo:accessNo,
        name: name,
        author: author,
        status: "Available",
        issuedTo:" "
    });
    logs.push("Book Added:"+name);

    alert("Book Added Successfully");
    displayBooks();
}

// Page Load
displayBooks();
// Delete Book
function deleteBook() {

    let id = Number(document.getElementById("bookId").value);
    let accessNo = document.getElementById("accessNo").value;

    let index = books.findIndex(book =>
        book.id == id ||
        book.accessNo.toLowerCase() == accessNo.toLowerCase()
    );

    if(index == -1){
        alert("Book Not Found");
        return;
    }

   let deletedBook = books[index];

logs.push("Book Deleted : " + deletedBook.name);

books.splice(index,1);

alert("Book Deleted Successfully");

displayBooks();
}


// Search Book
function searchBook() {
    let id = document.getElementById("bookId").value;
    let accessNo=document.getElementById("accessNo").value;
    let bookName=document.getElementById("bookName").value.toLowerCase();
    let book = books.find(b =>
    (id !== "" && b.id == id) ||
    (accessNo !== "" && b.accessNo.toLowerCase() === accessNo.toLowerCase()) ||
    (bookName !== "" && b.name.toLowerCase().includes(bookName)) ||
    (bookName !== "" && b.author.toLowerCase().includes(bookName))
);

    if (book) {
        alert(
            "Book Found\n\n"+
            "ID:"+book.id+
            "\nAccess No:"+book.accessNo+
            "\nBook Name:"+book.name+
            "\nAuthor:"+book.author+
            "\nSatus : " + book.status +
            "\nIssued To:"+book.issuedTo+
            "\nRoll No : " + book.rollNo +

"\nDepartment : " + book.department +

"\nYear : " + book.year +

"\nPhone : " + book.phone
        );
    } else {
        alert("Book Not Found");
    }
}

// Issue Book
function issueBook() {
    let id = Number(document.getElementById("bookId").value);
    let accessNo = document.getElementById("accessNo").value;
    let student = document.getElementById("studentName").value;
    // Count how many books this student already has
let issuedCount = books.filter(b =>
    b.issuedTo === student && b.status === "Issued"
).length;
if (issuedCount >= 5) {

    let issuedBooks = books
        .filter(b => b.issuedTo === student && b.status === "Issued")
        .map((b, i) => `${i + 1}. ${b.name}`)
        .join("\n");

    alert(
        "=========== LIBRARY NOTICE ===========\n\n" +
        "Student Name : " + student + "\n\n" +
        "Books Already Issued : " + issuedCount + "/5\n\n" +
        "Issued Books:\n" +
        issuedBooks +
        "\n\nMaximum Book Limit Reached!\n" +
        "Please return one book before issuing a new book."
    );

    return;
}


    

    let book = books.find(b => 
        b.id == id ||
        b.accessNo.toLowerCase() ==
        accessNo.toLowerCase()
    );

    if (!book) {
        alert("Book Not Found");
        return;
    }

    if (student === "") {
        alert("Enter Student Name");
        return;
    }

    if (book.status === "Issued") {
        alert("Already Issued to " + book.issuedTo);
        return;
    }
let rollNo = document.getElementById("rollNo").value;
let department = document.getElementById("department").value;
let year = document.getElementById("year").value;
let phone = document.getElementById("phone").value;

book.status = "Issued";
book.issuedTo = student;
book.rollNo = rollNo;
book.department = department;
book.year = year;
book.phone = phone;

logs.push(student + " Issued " + book.name);
    
 let today = new Date();

book.issueDate = today.toLocaleDateString();

let due = new Date(today);
due.setDate(due.getDate() + 10);

book.dueDate = due.toLocaleDateString();

studentHistory.push({
    student: student,
    rollNo: book.rollNo,
    department: book.department,
    year: book.year,
    phone: book.phone,
    book: book.name,
    accessNo: book.accessNo,
    issueDate: book.issueDate,
    dueDate: book.dueDate,
    status: book.status
});


    displayBooks();
}

// Return Book
function returnBook() {
    let id = Number(document.getElementById("bookId").value);
    let accessNo = document.getElementById("accessNo").value;
    let book = books.find(b =>
         b.id === id ||
        b.accessNo.toLowerCase()==
    accessNo.toLowerCase()
);

    if (!book) {
        alert("Book Not Found");
        return;
    }
    let today = new Date();
let dueDate = new Date(book.dueDate);

if (today > dueDate) {
    let lateDays = Math.ceil((today - dueDate) / (1000 * 60 * 60 * 24));
    let fine = lateDays * 10;

    alert("Late Return!\n\nLate Days : " + lateDays +
          "\nFine : ₹" + fine);
}
    book.status = "Available";
    book.issuedTo = "";
    logs.push(book.issuedTo + " Returned " + book.name);
    
    book.rollNo = "";

book.department = "";

book.year = "";

book.phone = "";
    book.issueDate = "";
    book.dueDate = "";

    alert("Book Returned Successfully");

    displayBooks();
}


//renew book
function renewBook(){

let id=Number(document.getElementById("bookId").value);

let book=books.find(b=>b.id==id);

if(!book){

alert("Book Not Found");

return;

}

if(book.status!="Issued"){

alert("Book is not Issued");

return;

}

let due=new Date(book.dueDate);

due.setDate(due.getDate()+10);

book.dueDate=due.toLocaleDateString();

alert("Book Renewed Successfully");

displayBooks();

}
//download pdf
function downloadPDF() {

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text("Library Book List", 20, 20);

    let y = 35;

    books.forEach(book => {
        doc.setFontSize(10);
        doc.text(
            `${book.id} | ${book.accessNo} | ${book.name} | ${book.author} | ${book.status}`,
            10,
            y
        );
        y += 8;

        if (y > 280) {
            doc.addPage();
            y = 20;
        }
    });

    doc.save("Library_Books.pdf");
}
//exit
function exitSystem() {
    alert("Thank You for Using Library Management System");
    window.close();
}

function viewLogs() {

    if (logs.length == 0) {
        alert("No Activities Yet");
        return;
    }

    alert(logs.join("\n"));
}
function viewStudentHistory() {

    let student = document.getElementById("studentName").value.trim();

    let history = studentHistory.filter(h =>
        h.student.toLowerCase() === student.toLowerCase()
    );

    if (history.length === 0) {
        alert("No History Found");
        return;
    }

    let msg = "=========== STUDENT HISTORY ===========\n\n";

    history.forEach((h, i) => {

        msg += "Record : " + (i + 1) + "\n";
        msg += "Student : " + h.student + "\n";
        msg += "Roll No : " + h.rollNo + "\n";
        msg += "Department : " + h.department + "\n";
        msg += "Year : " + h.year + "\n";
        msg += "Phone : " + h.phone + "\n";
        msg += "Book : " + h.book + "\n";
        msg += "Access No : " + h.accessNo + "\n";
        msg += "Issue Date : " + h.issueDate + "\n";
        msg += "Due Date : " + h.dueDate + "\n";
        msg += "Status : " + h.status + "\n";
        msg += "----------------------------------\n\n";
    });

    alert(msg);
}
function exportExcel() {

    let data = books.map(book => ({
        "Book ID": book.id,
        "Access No": book.accessNo,
        "Book Name": book.name,
        "Author": book.author,
        "Status": book.status,
        "Student": book.issuedTo,
        "Roll No": book.rollNo,
        "Department": book.department,
        "Year": book.year,
        "Phone": book.phone,
        "Issue Date": book.issueDate,
        "Due Date": book.dueDate
    }));

    let worksheet = XLSX.utils.json_to_sheet(data);

    let workbook = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(workbook, worksheet, "Library");

    XLSX.writeFile(workbook, "Library_Books.xlsx");
}
