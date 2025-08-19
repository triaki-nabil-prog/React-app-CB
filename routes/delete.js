const router = require('express').Router()
const Task = require('./../models/task')
const Machine = require('./../models/machine')
const Employe = require('./../models/employe')
const Curatif = require('./../models/curatif')
const verify = require('./../routes/verifyToken')


router.delete('/machines/:id', verify, function(request, response){
    if(request.user.zone!=="admin") return res.status(400).send('Acces refusé')
    let {id} = request.params
        
    Machine.findByPk(id)
    .then((machine) => {
        if(machine){
			machine.destroy().then(() => {
                    response.status(204).send()
                })
         } else {
            response.status(404).send()
        }
    })
})

router.delete('/employes/:id', verify, function(request, response){
    if(request.user.zone!=="admin") return res.status(400).send('Acces refusé')
    let {id} = request.params
    
    Employe.findByPk(id)
    .then((employe) => {
        if(employe){
            employe.setTasks([]).then(() => {
                employe.destroy().then(() => {
                    response.status(204).send()
                })
            })
         } else {
            response.status(404).send()
        }
    })
})

router.delete('/tasks/:id', verify, function(request, response){
    if(request.user.zone!=="admin") return res.status(400).send('Acces refusé')
    let {id} = request.params
    
    Task.findByPk(id)
    .then((task) => {
        if(task){
            task.setEmployes([]).then(() => {
                task.destroy().then(() => {
                    response.status(204).send()
                })
            })
         } else {
            response.status(404).send()
        }
    })
})

router.delete('/curatifTasks/:id', verify, function(request, response){
    if(request.user.zone!=="admin") return res.status(400).send('Acces refusé')
    let {id} = request.params
    
    Curatif.findByPk(id)
    .then((task) => {
        if(task){
            task.destroy().then(() => {
                    response.status(204).send()
                })
         } else {
            response.status(404).send()
        }
    })
})

module.exports = router