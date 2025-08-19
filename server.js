const express = require('express')
const bodyParser = require('body-parser')
const path = require('path');
var cors = require('cors')
const Task = require('./models/task')
const Machine = require('./models/machine')
const Employe = require('./models/employe')
const CompTask = require('./models/compTask')
const dotenv = require('dotenv')
var fs = require('fs');

dotenv.config()

const app = express()
app.use(express.static(path.join(__dirname, 'build')));
app.use(bodyParser.json({limit: '5mb'}))
app.use(cors())


Machine.hasMany(Task, {
    foreignKey: 'machineId',
    onDelete: 'CASCADE',
	hooks: true
})
Task.belongsTo(Machine,{
    foreignKey: 'machineId'
})

Task.belongsToMany(Employe, {
    through: 'task_employe',
    foreignKey: 'taskId',
    timestamps: false
})
Employe.belongsToMany(Task, {
    through: 'task_employe',
    foreignKey: 'employeId',
    timestamps: false
})
CompTask.belongsTo(Task,{
    foreignKey: 'taskId'
})
Task.hasMany(CompTask, {
    foreignKey: 'taskId',
})

CompTask.belongsToMany(Employe, {
    through: 'compTask_employe',
    foreignKey: 'compTaskId',
    timestamps: false
})
Employe.belongsToMany(CompTask, {
    through: 'compTask_employe',
    foreignKey: 'employeId',
    timestamps: false
})

//Import Routes
const getRoutes = require('./routes/get')
const postRoutes = require('./routes/post')
const deleteRoutes = require('./routes/delete')
const putRoutes = require('./routes/put')
const authRoutes = require('./routes/auth')
const rapportRoutes = require('./routes/rapport')

//Route middlewares
app.use('/api', getRoutes)
app.use('/api', postRoutes)
app.use('/api', deleteRoutes)
app.use('/api', putRoutes)
app.use('/api', rapportRoutes)
app.use('/', authRoutes)

app.use('/rapport', express.static('rapport'));
app.use("/db.db", express.static(__dirname + '/database/db.db'));

app.get('/*', function (req, res) {
    res.sendFile(path.join(__dirname, 'build', 'index.html'));
  });
  
function sauvegarde (){
    var d = new Date();
		fs.copyFile('database/db.db', 'database/sauvegarde/db '
		+(d.getDay()+1)+'.db', (err) => {
	if (err) throw err;
	});
}
 sauvegarde()   
 setInterval(function(){ 
    sauvegarde()   
  }, 86400000);

app.listen(process.env.PORT || 8081);
