### E-Commerce WebApplicatio
--- Bag Shop

### Models
1. UserModel
    fullname:string
    email:string
    password:string
    contact:number
    picture:db
    cart:array
    isAdmin:boolean
    orders:array

2. Product
    name:string
    price:number
    discount:number
    image:db
    bgcolor:string
    pannlecolor:string
    textcolor:string


--------------
Signup or login  page

--------------
Routes
/shop -> shop
/users/cart -> cart
/admin -> admin panel
/owners/products -> show all products
/owners/admin -> show admin to create products
