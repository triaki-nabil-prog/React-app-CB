const router = require('express').Router()
const User = require('./../models/users')
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken')
const verify = require('./verifyToken')


router.post('/login', function(req, res){
    User.findOne({ where: {zone: req.body.zone} }).then(user => {
        if(!user) return res.status(400).send('Informations incorrectes')
        bcrypt.compare(req.body.password, user.password).then(hash=>{
            if(!hash) return res.status(400).send('Mot de passe invalide')
            const token = jwt.sign({_id:user.userId, zone:user.zone, isAdmin:user.isAdmin}, process.env.TOKEN_SECRET)
            res.header('auth-token', token).status(200).send(token)
        }).catch(err=>{
            console.log("erreur",err.message)
        })
      })
})

router.get('/data', verify,function(req, res){
    res.send(req.user)
})



module.exports = router