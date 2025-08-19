const router = require('express').Router()
const Task = require('./../models/task')
const Machine = require('./../models/machine')
const Employe = require('./../models/employe')
const Curatif = require('./../models/curatif')
const verify = require('./../routes/verifyToken')



router.put('/employes/:id', verify, function(request, response){
	if(request.user.zone!=="admin") return res.status(400).send('Acces refusé')
	Employe.update(
		{
		 name: request.body.name,
		 job: request.body.job,
		 zone: request.body.zone,
		 preventif: request.body.preventif
		},
		{
		 where: {employeId: request.params.id},
		 returning: true,
		 plain: true
        }
	).then(Employe.findByPk(request.params.id).then((employe) => {
        response.json(employe)
    })
	)
})

router.put('/machines/:id', verify, function(request, response){
	if(request.user.zone!=="admin") return res.status(400).send('Acces refusé')
	Machine.update(
		{
		 name: request.body.name,
		 description: request.body.description,
		 codification: request.body.codification,
		 zone: request.body.zone
		},
		{
		 where: {machineId: request.params.id},
		 returning: true,
		 plain: true
        }
	).then(Machine.findByPk(request.params.id).then((machine) => {
        response.json(machine)
    })
	)
})

router.put('/tasks/:id', verify, function(request, response){
	if(request.user.zone!=="admin") return res.status(400).send('Acces refusé')
	Task.update(
		{
        title: request.body.title,
        description: request.body.description,
        dueDate: request.body.dueDate,
		periode: request.body.periode,
		machineId: request.body.machineId,
		zone: request.body.zone
		},
		{
		 where: {taskId: request.params.id},
		 returning: true,
		 plain: true
        }
	).then(Task.findByPk(request.params.id).then((task) => {
        response.json(task)
		task.setEmployes(request.body.employes)
    })
	)
})

router.put('/tasksValidate/:id', verify, function(request, response){
	if(request.user.zone!==request.body.zone && request.user.zone!=="admin") return res.status(400).send('Acces refusé')
	
	Task.update(
		{
			dueDate: request.body.dueDate,
		},
		{
		 where: {taskId: request.params.id},
		 returning: true,
		 plain: true
        }
	).then(Task.findByPk(request.params.id, 
		{include: {model: Employe, attributes:['employeId']}}).then((task) => {
        response.json(task)
    })
	)
})

router.put('/curatifTasks/:id', verify, function(request, response){
	if(request.user.zone!=="admin") return res.status(400).send('Acces refusé')
	Curatif.update(
		{
		title: request.body.title,
		comment: request.body.comment,
		zone: request.body.zone,
		compDate: request.body.compDate,
		startTime: request.body.startTime,
		endTime: request.body.endTime,
		machine: request.body.machine,
		influence: request.body.influence,
		intervenant: request.body.intervenant
		},
		{
		 where: {taskId: request.params.id},
		 returning: true,
		 plain: true
        }
	).then(Curatif.findByPk(request.params.id).then((task) => {
        response.json(task)
    })
	)
})

module.exports = router