// const num = [1,2,3,-1,5,6,7,8,9];

//   function getLowest (num){
//     let lowest = num[0];
//     for(let i=0 ; i<num.length ; i++){
//         if (lowest > num[i]) {
//           lowest = num[i];
//         }

//     }
//     return lowest;
//   }

//   console.log(getLowest(num));


// Find all numbers greater than 10

// const num = [1,2,3,4,56,6,7,8,9,29];

// function greaterThanTen(num){
//      let gtTen = [] ;
//      for( let i  = 0 ; i<num.length ;i++){
//          if (num[i]>10){
        
//              gtTen.push(num[i]);
//          }
//      }
//                   return gtTen;

// }
//      console.log(greaterThanTen(num));


// Find all Even numbers 
// const numbers = [12, 7, 24, 9, 30, 15, 8, 11];

//  function getEven(numbers){
//     let even=[];
//     for(let i =0 ; i<numbers.length ;i++){
//       if (numbers[i] % 2 === 0) {
//         even.push(numbers[i]);

//       }
//     }
//           return even;

//  }

//  console.log(getEven(numbers));

//  Double Elements of an array 
    //  const numbers = [2, 4, 6, 8, 10];

    //  function getDouble(numbers){
    //         let double = [];

    //     for( let i = 0 ; i<numbers.length ; i++){
    //         double.push(numbers[i]*2);
    //     }
    //     return double;

    //  }

    //  console.log(getDouble(numbers));

 //  Use of map  function 
    // const marks = [45, 60, 75, 80, 90];
    // let newMarks=marks.map(function(mark){
    //     return mark+5;
    // } )

    // console.log(newMarks);

//  filter function
    // let projects = [
    //   { name: "Library Management System", completed: true },
    //   { name: "Weather App", completed: false },
    //   { name: "Portfolio Website", completed: true },
    //   { name: "E-commerce App", completed: false },
    // ];

    // let completedProjects = projects.filter(function (project) {
    //     return project.completed;
    // });

    // console.log(completedProjects);
// foreach function
    // const skills = ["HTML", "CSS", "JavaScript", "Laravel"];
    // skills.forEach(function(skill){
    //     console.log(`My Skill is ${skill}`);
    // })
// combine filter and map 
    // const projects = [
    //   { name: "Library Management System", completed: true },
    //   { name: "Weather App", completed: false },
    //   { name: "Portfolio Website", completed: true },
    //   { name: "E-commerce App", completed: false },
    // ];

    //  let completedProjects=   projects.filter(function(project){
    //     return project.completed;
    // })

    // .map(function(project){
    //     return project.name;
    // })

    // console.log(completedProjects);
// Object practice 

    // const project = {
    //   name: "Library Management System",
    //   category: "Laravel",
    //   completed: true,
    //   technologies: ["Laravel", "PHP", "MySQL", "JavaScript"],
    //   details: {
    //     description: "A system to manage books and members.",
    //     features: ["Book management", "Member management", "Borrow and return"],
    //   },
    // };

    // console.log(project.name);
    // console.log(project.technologies[2]);
    // console.log(project.details.description);
    // console.log(project.details.features[1]);
    // console.log(project.completed);
    // console.log(`My Library Management System project is built with ${project.category}. `);
// Object destructuing 
        const project = {
          name: "Library Management System",
          category: "Laravel",
          completed: true,
          technologies: ["Laravel", "PHP", "MySQL", "JavaScript"],
          details: {
            description: "A system to manage books and members.",
            features: [
              "Book management",
              "Member management",
              "Borrow and return",
            ],
          },
        };

        const{name : projectName ,category,details:{description}} = project;
        console.log(projectName)
        console.log(category);
        console.log(description);

        // Remember: Destructuring renaming creates a new variable; it does not modify the original object.
        

