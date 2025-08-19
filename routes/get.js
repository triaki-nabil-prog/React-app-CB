const Sequelize = require('sequelize')
const router = require('express').Router()
const Task = require('./../models/task')
const Machine = require('./../models/machine')
const Employe = require('./../models/employe')
const CompTask = require('./../models/compTask')
const Curatif = require('./../models/curatif')
const verify = require('./../routes/verifyToken')

router.get('/employes', verify, function(request, response){
    Employe.findAll({
        attributes: ['employeId', 'name', 'job', 'zone'],
        where: {preventif:0}		
	}).then((employe) => {
        response.json(employe)
    })
})

router.get('/employes/:zone', verify, function(request, response){
    let {zone} = request.params
    if(request.user.zone!==zone && request.user.zone!=="admin") return res.status(400).send('Acces refusé')
    
    Employe.findAll({
		where: {zone: zone},
		attributes: ['employeId', 'name', 'job', 'preventif', 'zone']		
	}).then((employe) => {
        response.json(employe)
    })
})

router.get('/employe/:id', verify, function(request, response){
	let {id} = request.params
	
	Employe.findByPk(id, {
		include: [{
			model: Task,
		include:[
		{
			model: Machine
		}
		]
		}]
    }).then((employe) => {
        response.json(employe)
    })
})


router.get('/tasks/:zone', verify, function(request, response){
    let {zone} = request.params
    if(request.user.zone!==zone && request.user.zone!=="admin") return res.status(400).send('Acces refusé')
	
    Task.findAll({
		where: {zone: zone},
		attributes: ['taskId', 'dueDate', 'title', 'periode', 'machineId', 'zone', 'description'],
        include: [{model: Machine, attributes:['name', 'machineId']},
        {model: Employe, attributes:['name']}]
    }).then((task) => {
        response.json(task)
    })
})

router.get('/task/:id', verify, function(request, response){
    let {id} = request.params

    Task.findByPk(id, {
        include: [Employe, Machine],
		paranoid: false
    }).then((task) => {
        if(task){
            response.json(task)
        }else{
            response.status(404).send()
        }
        
    })
})

router.get('/machines', verify,function(request, response){
    Machine.findAll().then((machine) => {
        response.json(machine)
    })
})

router.get('/machines/:zone', verify,function(request, response){
    let {zone} = request.params
    if(request.user.zone!==zone && request.user.zone!=="admin") return res.status(400).send('Acces refusé')
	
    Machine.findAll({where: {zone: zone}}).then((machine) => {
        response.json(machine)
    })
})

router.get('/machine/:id', verify, function(request, response){
	let {id} = request.params
	
    Machine.findByPk(id, {
        include: [Task]
    }).then((machine) => {
        response.json(machine)
    })
})

router.get('/compTasks/:zone', verify, function(request, response){
    let {zone} = request.params
    if(request.user.zone!==zone && request.user.zone!=="admin") return res.status(400).send('Acces refusé')
    
    const my = request.query.selection.split('-')

    const month = parseInt(my[1])
    const year = parseInt(my[0])

    var startDate = new Date();
    startDate.setFullYear(year, month-1, 1);
    startDate.setHours(1)
    startDate.setMinutes(0)
    startDate.setSeconds(0)

    var endDate = new Date();
    endDate.setFullYear(year, month, 0);
    endDate.setHours(23)
    endDate.setMinutes(59)
    endDate.setSeconds(59)

    const Op = Sequelize.Op;
	
    CompTask.findAll({
            where: {
                zone: zone,
                createdAt: {
                    [Op.between]: [startDate, endDate]
                }
            },
            include: [{
                model: Employe, 
                attributes: ['name']
            }],
            attributes: ['compTaskId', 'compDate', 'title', 'machineId', 'machineName', 'color']
        }).then((compTask) => {
        response.json(compTask)
    })
})

router.get('/compTask/:id', verify, function(request, response){
    let {id} = request.params	
    
    CompTask.findByPk(id, {
        include: [Task, Employe],
		paranoid: false
    }).then((compTask) => {
        response.json(compTask)
    })
})

////
router.get('/curatifTasks', verify, function(request, response){
    const my = request.query.selection.split('-')
    const month = parseInt(my[1])
    const year = parseInt(my[0])

    var startDate = new Date();
    startDate.setFullYear(year, month-1, 1);
    startDate.setHours(1)
    startDate.setMinutes(0)
    startDate.setSeconds(0)

    var endDate = new Date();
    endDate.setFullYear(year, month, 0);
    endDate.setHours(23)
    endDate.setMinutes(59)
    endDate.setSeconds(59)

    const Op = Sequelize.Op;

    Curatif.findAll({
		where: {
            compDate: {
                [Op.between]: [startDate, endDate]
            }
        },
        order: [
            ['compDate', 'DESC'],
        ]		
	}).then((tasks) => {
        response.json(tasks)
    })
})

router.get('/curatifTasks/:zone', verify, function(request, response){
    let {zone} = request.params
    if(request.user.zone!==zone && request.user.zone!=="admin") return res.status(400).send('Acces refusé')

    const my = request.query.selection.split('-')
    const month = parseInt(my[1])
    const year = parseInt(my[0])

    var startDate = new Date();
    startDate.setFullYear(year, month-1, 1);
    startDate.setHours(1)
    startDate.setMinutes(0)
    startDate.setSeconds(0)

    var endDate = new Date();
    endDate.setFullYear(year, month, 0);
    endDate.setHours(23)
    endDate.setMinutes(59)
    endDate.setSeconds(59)

    const Op = Sequelize.Op;
    
    Curatif.findAll({
		where: {
            zone: zone,
            compDate: {
                [Op.between]: [startDate, endDate]
            }
        },
        order: [
            ['compDate', 'DESC'],
        ]	
	}).then((tasks) => {
        response.json(tasks)
    })
})

router.get('/curatifTasksMachine/:machine', verify, function(request, response){
    let {machine} = request.params
    
    Curatif.findAll({
		where: {
            machine: machine
        },
        order: [
            ['compDate', 'DESC'],
        ]	
	}).then((tasks) => {
        response.json(tasks)
    })
})


router.get('/curatifTask/:id', verify, function(request, response){
	let {id} = request.params
	
	Curatif.findByPk(id).then((task) => {
        response.json(task)
    })
})

module.exports = router