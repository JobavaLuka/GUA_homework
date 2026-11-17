function calculate(a, b, operator) {

    let result;

    switch (operator) {
        case "+":
            result = a + b;
            break;
        case "-":
            result = a - b;
            break;
        case "*":
            result = a * b;
            break;
        case "/":
            if (b === 0) {
                return "ნულზე გაყოფა შეუძლებელია.";
            }
            result = a / b;
            break;
        default:
            return "არასწორი მოქმედება.";
    }

    return result;
}

calculate(10, 5, "+")
calculate(10, 5, "-")
calculate(10, 5, "*")
calculate(10, 5, "/")