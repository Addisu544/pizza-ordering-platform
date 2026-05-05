const jwt = require('jsonwebtoken');

const authenticateToken = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1];
    console.log('Authorization Header:', req.headers['authorization']);

    if (!token) {
        console.log('No token provided');
        return res.sendStatus(401);
    }

    jwt.verify(token, process.env.JWT_SECRET || 'secret_key', (err, user) => {
        if (err) {
            console.log('Token verification error:', err);
            return res.sendStatus(403);
        }
        req.user = user;
        console.log('Authenticated user:', req.user);
        next();
    });
};

module.exports = { authenticateToken };
