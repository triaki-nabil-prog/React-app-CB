const router = require('express').Router()
const Task = require('./../models/task')
const verify = require('./../routes/verifyToken')
var PizZip = require('pizzip');
var Docxtemplater = require('docxtemplater');
var fs = require('fs');
const path = require('path');

const loadDoc = (data, file, zone) => {
    return new Promise((resolve, reject) => {
		var content = fs.readFileSync(path.join(__dirname, '../rapport', file+'_model.docx'), 'binary');

		var zip = new PizZip(content);

		var doc = new Docxtemplater(zip);
	    doc.setData(data);

	    try {
	        // render the document (replace all occurences of {first_name} by John, {last_name} by Doe, ...)
	        doc.render()
	    }
	    catch (error) {
	        var e = {
	            message: error.message,
	            name: error.name,
	            stack: error.stack,
	            properties: error.properties,
	        }
	        console.log(JSON.stringify({error: e}));
	        // The error thrown here contains additional information when logged with JSON.stringify (it contains a property object).
	        throw error;
	        reject()
	    }

	    var buf = doc.getZip()
	                    .generate({type: 'nodebuffer'});

	    // buf is a nodejs buffer, you can either write it to a file or do anything else with it.
	    fs.writeFileSync(path.join(__dirname, '../rapport/output', file+'_'+zone+'.docx'), buf);
	    resolve()
      });
}

router.post('/today', function(request, response){

    loadDoc(request.body,'liste_taches',request.body.zone+'_'+request.body.date_format)
    .then(()=>{
        response.status(200).send()
    }).catch(()=>{
        response.status(400).send()
    })
})

router.post('/taches_comp', function(request, response){

    loadDoc(request.body,'préventif',request.body.zone+'_'+request.body.mois.replace(/[ ]/g,'_'))
    .then(()=>{
        response.status(200).send()
    }).catch(()=>{
        response.status(400).send()
    })
})

router.post('/mensuel', function(request, response){

    loadDoc(request.body,'curatif',request.body.zone+'_'+request.body.mois.replace(/[ ]/g,'_'))
    .then(()=>{
        response.status(200).send()
    }).catch(()=>{
        response.status(400).send()
    })
})

router.post('/mensuel_tout', function(request, response){

    loadDoc(request.body,'curatif_tout',request.body.mois.replace(/[ ]/g,'_'))
    .then(()=>{
        response.status(200).send()
    }).catch(()=>{
        response.status(400).send()
    })
})

module.exports = router