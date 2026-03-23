const express = require('express');
const app = express();

app.get('/calc/:op/:num1/:num2', (req, res) => {
    const { op, num1, num2 } = req.params;
    const a = Number(num1);
    const b = Number(num2);
    let result;
    if (op === 'add') {
        result = a + b;
    }else if (op === 'minus') {
        result = a - b;
    }else if (op === 'multi') {
        result = a * b;
    }else{
        return res.send('უცნობი ოპერაცია');
    }
    res.send(`შედეგი არის ${result}`);
});

app.listen(8080, () => {
    console.log('Server running on http://localhost:8080');
});