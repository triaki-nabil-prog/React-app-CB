const router = require('express').Router()
const Task = require('./../models/task')
const Machine = require('./../models/machine')
const Employe = require('./../models/employe')
const CompTask = require('./../models/compTask')
const Curatif = require('./../models/curatif')
const verify = require('./../routes/verifyToken')


router.post('/machines', verify, function(request, response){
    if(request.user.zone!=="admin") return res.status(400).send('Acces refusé')

    Machine.create({
        name: request.body.name,
		description: request.body.description,
        codification: request.body.codification,
        zone: request.body.zone
    }).then((machine) => {
        response.json(machine)
    }, (validation) => {
        response.json({
			errors: validation.errors.map((error) => {
				return error.message
		})
      })
	})
})

router.post('/employes', verify, function(request, response){
    if(request.user.zone!=="admin") return res.status(400).send('Acces refusé')

    Employe.create({
        name: request.body.name,
        job: request.body.job,
        zone: request.body.zone,
        preventif: request.body.preventif		
    }).then((employe) => {
        response.json(employe)
    }, (validation) => {
        response.json({
			errors: validation.errors.map((error) => {
				return error.message
		})
    })
})
})

router.post('/tasks', verify, function(request, response){
    if(request.user.zone!=="admin") return res.status(400).send('Acces refusé')

    Task.create({
        title: request.body.title,
        description: request.body.description,
        dueDate: request.body.dueDate,
		periode: request.body.periode,
		machineId: request.body.machineId,
		zone: request.body.zone,
    }).then((task) => {
        response.json(task)
        task.setEmployes(request.body.employes)
    }, (validation) => {
        response.json({
			errors: validation.errors.map((error) => {
				return error.message
		})
    })
})
})

router.post('/compTasks', verify, function(request, response){
    if(request.user.zone!==request.body.zone && request.user.zone!=="admin") return res.status(400).send('Acces refusé')

    CompTask.create({
        title: request.body.title,
        description: request.body.description,
        dueDate: request.body.dueDate,
		periode: request.body.periode,
		machineId: request.body.machineId,
		machineName: request.body.machineName,
		zone: request.body.zone,
		comment : request.body.comment,
		compDate : request.body.compDate,
        taskId: request.body.taskId,		
        color: request.body.color
    }).then((compTask) => {
        response.json(compTask)
        compTask.setEmployes(request.body.employes)
    }, (validation) => {
        response.json({
			errors: validation.errors.map((error) => {
				return error.message
		})
    })
})
})

router.post('/curatifTasks', verify, function(request, response){
    if(request.user.zone!==request.body.zone && request.user.zone!=="admin" && request.user.zone!=="curatif") return response.status(400).send('Acces refusé')

    Curatif.create({
        title: request.body.title,
        comment: request.body.comment,        
        compDate: request.body.compDate,
        startTime: request.body.startTime,
        endTime: request.body.endTime,
        machine: request.body.machine,
        intervenant: request.body.intervenant,
        influence: request.body.influence,
        zone: request.body.zone,
    }).then((task) => {
        response.json(task)
    }, (validation) => {
        response.json({
			errors: validation.errors.map((error) => {
				return error.message
		})
    })
})
})

module.exports = router