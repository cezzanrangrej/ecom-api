# Expected API Failures

This file lists expected failure responses based on current `class-validator` DTO rules, guards, and explicit exceptions thrown in services.

## Common failures

- **400 Bad Request**: Validation fails (`ValidationPipe`) or business-rule bad request.
- **401 Unauthorized**: Missing/invalid JWT cookie on protected routes.
- **403 Forbidden**: Authenticated user lacks permission (RBAC/roles), or review attempted for unpurchased product.
- **404 Not Found**: Target resource does not exist.
- **500 Internal Server Error**: Explicit server-side failure path in review listing.

## Auth

- `POST /auth/login`
  - `401`: bad credentials.
  - `400`: invalid request payload.
- `POST /auth/register`
  - `400`: email already taken.
  - `400`: invalid email/invalid payload.

## Users

- `GET|PATCH|DELETE /user/:id`
  - `404`: user not found.
  - `401/403`: not authenticated or not authorized.
- `PATCH /user/:id`
  - `400`: invalid `name`.

## Categories

- `GET /category/:id`
  - `404`: category not found.
- `PATCH|DELETE /category/:id`
  - `404`: category not found.
  - `401/403`: not authenticated or not authorized.
- `POST|PATCH /category`
  - `400`: invalid request payload.

## Products

- `GET /product/:id`
  - `404`: product not found.
- `POST|PATCH /product`
  - `404`: category not found.
  - `400`: invalid payload.
  - `401/403`: not authenticated or not authorized.
- `PATCH /product/:id/stock`
  - `404`: product not found.
  - `400`: invalid payload.
- Internal order flow (`OrderItemService` / `ProductService`)
  - `400`: not enough stock.
  - `404`: product not found.

## Cart

- `GET /cart`
  - `404`: cart not found for user.
  - `401/403`: not authenticated or not authorized.
- `POST /cart/add`
  - `400`: product not found.
  - `400`: product already added in cart.
  - `400`: cart not found (internal add-item path).
- `DELETE /cart/remove`
  - `404`: cart not found for user.
  - `400`: cart item not found.
- `PATCH /cart/update`
  - `404`: cart not found for user.
  - `404`: product not found in the cart.
  - `400`: invalid payload.

## Orders

- `GET /order`
  - `404`: no orders found for current user.
  - `401/403`: not authenticated or not authorized.
- `POST /order`
  - `404`: no cart/no items in cart.
  - `400`: not enough stock while creating order items.
- `PATCH /order/:id/status`
  - `404`: order not found.
  - `400`: invalid status enum.
  - `401/403`: not authenticated or not authorized.

## Reviews

- `GET /review/product/:productId`
  - `404`: no review found for product.
- `GET /review`
  - `404`: no reviews for current user.
  - `401/403`: not authenticated or not authorized.
- `GET /review/all`
  - `404`: no reviews found.
  - `500`: failed to fetch reviews (service fallback path).
  - `401/403`: not authenticated or not authorized.
- `POST /review`
  - `404`: product not found.
  - `403`: user has not purchased product.
  - `400`: invalid payload (rating range, missing fields).
- `DELETE /review/:id`
  - `404`: review not found.
  - `401/403`: not authenticated or not authorized.
