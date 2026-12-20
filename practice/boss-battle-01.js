// // // const orders = [
// // //   {
// // //     id: 1,
// // //     customer: {
// // //       name: "Ammar",
// // //       city: "Rawalakot",
// // //     },
// // //     items: [
// // //       { name: "Laptop", price: 800, quantity: 1 },
// // //       { name: "Mouse", price: 20, quantity: 2 },
// // //     ],
// // //     status: "completed",
// // //   },
// // //   {
// // //     id: 2,
// // //     customer: {
// // //       name: "Sara",
// // //       city: "Islamabad",
// // //     },
// // //     items: [{ name: "Keyboard", price: 50, quantity: 1 }],
// // //     status: "pending",
// // //   },
// // //   {
// // //     id: 3,
// // //     customer: {
// // //       name: "Ali",
// // //       city: "Rawalakot",
// // //     },
// // //     items: [{ name: "Monitor", price: 200, quantity: 2 }],
// // //     status: "completed",
// // //   },
// // //   {
// // //     id: 4,
// // //     customer: {
// // //       name: "Zara",
// // //       city: "Lahore",
// // //     },
// // //     items: [],
// // //     status: "cancelled",
// // //   },
// // // ];

// // // // Completed Orders
// // // let completedOrders = orders.filter(
// // //     (order)=>{
// // //         return order.status==="completed"
// // //     }
// // // )

// // // console.log(completedOrders);
// // // // for every completed order calculated total
// // // let orderTotal = completedOrders.map((order) => {
    
// // //     let total = order.items.reduce((acc, item) => {
// // //     return acc + item.price * item.quantity;
// // //   }, 0);

// // //   let completed = {
// // //     name: order.customer.name,
// // //     sum :total,

// // //   }
// // //   return completed;

// // // });
// // // console.log(orderTotal);

// // // // total ravenue
// // //     const totalRevenue = orderTotal.reduce((acc,order)=>{
// // //        return  acc+order.sum;
// // //     },0)

// // //     console.log(totalRevenue);

// // // //  ncomplete customer info retrive  city  nullish optonal chaning and find()

// //   // const orders = [
// //   //   {
// //   //     id: 1,
// //   //     customer: {
// //   //       name: "Ammar",
// //   //       city: "Rawalakot",
// //   //     },
// //   //     items: [
// //   //       { name: "Laptop", price: 800, quantity: 1 },
// //   //       { name: "Mouse", price: 20, quantity: 2 },
// //   //     ],
// //   //     status: "completed",
// //   //   },
// //   //   {
// //   //     id: 2,
// //   //     customer: {
// //   //       name: "Sara",
// //   //       city: "Islamabad",
// //   //     },
// //   //     items: [{ name: "Keyboard", price: 50, quantity: 1 }],
// //   //     status: "pending",
// //   //   },
// //   //   {
// //   //     id: 3,
// //   //     customer: {
// //   //       name: "Ali",
// //   //       city: "Rawalakot",
// //   //     },
// //   //     items: [{ name: "Monitor", price: 200, quantity: 2 }],
// //   //     status: "completed",
// //   //   },
// //   //   {
// //   //     id: 4,
// //   //     customer: {
// //   //       name: "Zara",
// //   //       city: "Lahore",
// //   //     },
// //   //     items: [],
// //   //     status: "cancelled",
// //   //   },
// //   //   {
// //   //   id: 5,
// //   //   customer: {
// //   //     name: "Usman",
// //   //     city: null
// //   //   }
// //   // }
    
// //   // ];

// // // let customer = orders.find((order) => order.id === 5);
// // // let required= customer?.customer?.city??"unknown City";
// // // console.log(required);

// // // Question 1: Check whether at least one order has the status "pending".
// // // User f SOme ();

// // //  console.log(
// // //    orders.some((order) => {
// // //      return order?.status === "pending";
// // //    }),
// // //  ); 

// // //  console.log(
// // //   orders.every((order)=>{
// // //      return Boolean(order.customer.name );
// // //   })
// // //  )

// // // console.log(
// // //   orders.every((order)=>{
// // //      return order.items.length;
// // //   })
// // // )

// // // Group Order By city 
// // // console.log(
// //   //   orders.reduce((acc,order)=>{
// //   //     let required = order?.customer?.city ??"Unknown City ";
// //   //     if(!acc[required]){
// //   //       acc[required]=[];
// //   //     }
// //   //     acc[required].push(order.customer.name);
// //   //     return acc;

// //   //   },{})
// //   // )

// // // Next Task 
// // const orders = [
// //   { id: 1, customer: "Ammar", total: 500, status: "completed" },
// //   { id: 2, customer: "Sara", total: 0, status: "pending" },
// //   { id: 3, customer: "Ali", total: 300, status: "completed" },
// //   { id: 4, customer: "Zara", total: 200, status: "cancelled" },
// //   { id: 5, customer: "Usman", total: 0, status: "pending" },
// //   { id: 6, customer: "Ammar", total: 150, status: "completed" },
// // ];

// // //   const completedOrders = orders.filter(
// // //     (order)=>{
// // //     return   order.status==="completed" && order.total>0;
// // //     }
// // //   )
// // //   console.log(completedOrders);

// // // // Total revenue Generated
// // // const revenue= completedOrders.reduce(
// // // (acc,order)=>{
// // //       return acc + order.total;
       
// // // },0)
  
// // //   console.log(revenue);

// // // how many order each customers has placed

  
// //  const totalOrders = orders.reduce(
// //   (acc ,order)=>{
// //       let name = order.customer;
// //       if(!acc[name]){
// //         acc[name]=0;
// //       }
// //       acc[name]++;
// //       return acc;
// //   },{}
// //  )

// //  console.log(totalOrders);


// // count order on base of loc like islamabd rwk 

// const orders = [
//   {
//     id: 1,
//     customer: { name: "Ammar", city: "Rawalakot" },
//     total: 500,
//   },
//   {
//     id: 2,
//     customer: { name: "Sara", city: "Islamabad" },
//     total: 300,
//   },
//   {
//     id: 3,
//     customer: { name: "Ali", city: "Rawalakot" },
//     total: 700,
//   },
//   {
//     id: 4,
//     customer: { name: "Zara", city: "Lahore" },
//     total: 200,
//   },
//   {
//     id: 5,
//     customer: { name: "Usman", city: "Islamabad" },
//     total: 400,
//   },
// ];

// console.log(
//   orders.reduce(
//     (acc,order)=>{
//       let city = order?.customer?.city ||"unknown city ";
//       if(!acc[city]){
//         acc[city]=0;
//       }
//       acc[city]++;
//       return acc;
//     },{}
//   )
// )

// console.log(
//    orders.reduce(
//     (acc,order)=>{
//       let city = order?.customer?.city || "UNknown City";
//       if(!acc[city]){
//         acc[city]=0;
//       }
//       acc[city]=acc[city]+order.total;
//       return acc;
//     },{}
//    )
// )

// // group customer by city 
// console.log(
//   orders.reduce(
//     (acc,order)=>{
//     let city = order?.customer?.city || "Unknown City";
//       if(!acc[city]){
//         acc[city]=[];
//       }
//       acc[city].push(order.customer.name);
//       return acc;

//     },{}
//   )
// )

//     BOSS BATTLE 

const orders = [
  {
    id: 1,
    customer: {
      name: "Ammar",
      city: "Rawalakot",
    },
    status: "completed",
    items: [
      { name: "Laptop", price: 800, quantity: 1 },
      { name: "Mouse", price: 20, quantity: 2 },
    ],
  },
  {
    id: 2,
    customer: {
      name: "Sara",
      city: "Islamabad",
    },
    status: "pending",
    items: [{ name: "Keyboard", price: 50, quantity: 1 }],
  },
  {
    id: 3,
    customer: {
      name: "Ali",
      city: "Rawalakot",
    },
    status: "completed",
    items: [{ name: "Monitor", price: 200, quantity: 2 }],
  },
  {
    id: 4,
    customer: {
      name: "Zara",
      city: "Lahore",
    },
    status: "completed",
    items: [{ name: "Desk", price: 150, quantity: 1 }],
  },
  {
    id: 5,
    customer: {
      name: "Usman",
      city: "Islamabad",
    },
    status: "completed",
    items: [{ name: "Mouse", price: 20, quantity: 3 }],
  },
];
// Comleted Orders
let completedOrders = orders.filter((order)=>{
  return order.status ==="completed";
})

// //order customers 
//   let orderCustomers=completedOrders.reduce((acc,order)=>{
//   let city = order.customer.city;
  
//   if(!acc[city]){
//     acc[city]=[];
    
//   }
//   acc[city].push(order.customer.name);
//   return acc;
// },{}
// )

// console.log(orderCustomers);
// // total orders
// let totalOrder = completedOrders.reduce((acc, order) => {
//   let city = order.customer.city;

//   if (!acc[city]) {
//     acc[city] = 0;
//   }
//   acc[city]=acc[city]+1;
//   return acc;
// }, {});

// console.log(totalOrder);

// let totalRevenue = completedOrders.reduce((acc, order) => {
//   let city = order.customer.city;

//   if (!acc[city]) {
//     acc[city] = 0;
//   }
//   for(let i =0 ; i<order.items.length;i++){
//       let price = order.items[i].price * order.items[i].quantity;
//       acc[city]=acc[city]+price;

//   }
//   return acc;
// }, {});

// console.log(totalRevenue);


// Combining All togather 
let report = completedOrders.reduce((acc, order) => {
  let city = order.customer.city;

  if (!acc[city]) {
    acc[city] = {
        customer :[],
        totalOrders :0,
        totalRevenue:0      
    };
  }

  acc[city].customer.push(order.customer.name);
  acc[city].totalOrders ++;
  
  for(let i =0 ; i<order.items.length ;i++){
    let price = order.items[i].price *order.items[i].quantity;
    acc[city].totalRevenue =acc[city].totalRevenue +price;
  }
 
  return acc;
}, {});

console.log(report);


