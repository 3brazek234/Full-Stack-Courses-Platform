const { body } = require("express-validator")

const validationSchema = ()=> {
    return [
          body("title").isLength({ min: 5 }).notEmpty()
    ]
}
module.exports = validationSchema