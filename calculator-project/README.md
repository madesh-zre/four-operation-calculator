# Four-Operation Calculator

Two number inputs and four buttons (add, subtract, multiply, divide). Plain HTML, CSS and JavaScript. No `eval`.

## Run
Open `index.html` in a browser.

## Test examples
| # | First | Second | Operation | Expected result |
|---|-------|--------|-----------|-----------------|
| 1 | 12 | 8 | Add | 12 + 8 = 20 |
| 2 | 15 | 6.5 | Subtract | 15 - 6.5 = 8.5 |
| 3 | 7 | 6 | Multiply | 7 * 6 = 42 |
| 4 | 20 | 4 | Divide | 20 / 4 = 5 |
| 5 | abc | 5 | Add | Please enter valid numbers only. |

Also handled: blank input and divide by zero ("Cannot divide by zero.").

## What I learned
Input values are text, so they must be checked and converted with `Number` before any math.
