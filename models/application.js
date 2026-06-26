const mongoose = require("mongoose");

const {Schema} = mongoose;

const applicationSchema = new Schema({
    userId:{
        type:String,
        required:true
    },
    company:{
        type:String,
        required:true
    },
    role:{
        type:String,
        required:true
    },
    status:{
        type:String,
        required:true
    },
    appliedDate:{
        type:Date,
        default:Date.now,
        required:true
    }
})

module.exports =  mongoose.model('Application',applicationSchema);

// class App {
//     constructor(company,role,status,appliedDate,id) {
//         this.company = company;
//         this.role = role;
//         this.status = status;
//         this.appliedDate = appliedDate;
//         if(id)
//         {
//             this._id = new mongodb.ObjectId(id);
//         }
//     }
//     save() {
//         /** @type {import('mongodb').Db} */
//         const db = getDb();
//         let dbOp;
//         if(this._id)
//         {
//             const updatedData = {
//                 company: this.company,
//                 role: this.role,
//                 status: this.status,
//                 appliedDate: this.appliedDate
//             }
//             dbOp = db.collection('application').updateOne({_id:this._id},{$set:updatedData});
//         }
//         else
//         {
//             dbOp = db.collection('application').insertOne(this);
//         }
//         return dbOp
//         .then(result => {
//             console.log(result);
//             return result;
//         })
//         .catch(err => {
//             console.log(err);
//         })
//     }

//     static findById(id) {
//         /** @type {import('mongodb').Db} */
//         const db = getDb();
//         return db.collection('application')
//         .find({_id:new mongodb.ObjectId(id)})
//         .next()
//         .then(app => {
//             console.log(app);
//             return app;
//         })
//         .catch(err => {
//             console.log(err);
//         })
//     }

//     static deleteById(id) {
//         /** @type {import('mongodb').Db} */
//         const db = getDb();
//         return db.collection('application').deleteOne({_id:new mongodb.ObjectId(id)})
//         .then(() => {
//             console.log("deleted successfully");
//         })
//         .catch(err => {
//             console.log(err);
//         })
//     }
//     static fetchAll() {
//         /** @type {import('mongodb').Db} */
//         const db = getDb();
//         return db.collection('application')
//         .find()
//         .toArray()
//         .then(applications => {
//             return applications;
//         })
//         .catch(err => {
//             console.log(err);
//         })
//     }
// }

// module.exports = App;