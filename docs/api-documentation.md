# API Documentation

Base URL: `http://localhost:3000`

Swagger file in this repository: [`../swagger.json`](../swagger.json)

## Authentication model

- `POST /auth/login` sets authentication cookies (`Authentication`, `IsAuthenticated`).
- JWT strategy reads token from cookie: `Authentication`.
- Protected routes are guarded by `AuthGuard('jwt')` + `ACGuard` (role/permission checks).

## Endpoints

### Auth

- `POST /auth/login` - Login user
- `POST /auth/register` - Register user
- `GET /auth/status` - Get current auth status (returns user if authenticated)
- `POST /auth/logout` - Clear auth cookies

### Users (admin access)

- `GET /user` - Fetch all users
- `GET /user/:id` - Fetch one user
- `PATCH /user/:id` - Update user name
- `DELETE /user/:id` - Delete user

### Categories

- `GET /category` - Fetch all categories (public)
- `GET /category/:id` - Fetch category by id (public)
- `POST /category` - Create category (admin)
- `PATCH /category/:id` - Update category (admin)
- `DELETE /category/:id` - Delete category (admin)

### Products

- `GET /product` - Fetch/filter products (`sort`, `categoryId`, `productName`)
- `GET /product/:id` - Fetch product by id
- `POST /product` - Create product (admin)
- `PATCH /product/:id` - Update product (admin)
- `PATCH /product/:id/stock` - Update product stock (admin)
- `DELETE /product/:id` - Delete product (admin)

### Cart (customer own cart)

- `GET /cart` - Fetch logged-in user cart
- `POST /cart/add` - Add product to cart
- `DELETE /cart/remove` - Remove product from cart
- `PATCH /cart/update` - Update cart product quantity

### Orders

- `GET /order/all` - Fetch all orders (admin)
- `GET /order` - Fetch logged-in user orders
- `POST /order` - Place order from current cart
- `PATCH /order/:id/status` - Update order status (admin)

### Reviews

- `GET /review/product/:productId` - Fetch product reviews (public)
- `GET /review/all` - Fetch all reviews (admin)
- `GET /review` - Fetch logged-in user reviews
- `POST /review` - Create review for purchased product
- `DELETE /review/:id` - Delete review

## Main request DTOs

- Auth: `UserLoginDTO`, `RegisterUserDto`
- Category: `CreateCategoryDto`, `UpdateCategoryDto`
- Product: `CreateProductDto`, `UpdateProductDto`, `UpdateProductStockDto`
- Cart: `CreateCartDto`, `RemoveFromCartDTO`, `UpdateCartDto`
- Order: `UpdateOrderDto` (`pending | confirmed | shipped | delivered | canceled`)
- Review: `CreateReviewDto`
- User: `UpdateUserDto`
