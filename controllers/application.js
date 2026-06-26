const pdfParse = require("pdf-parse-fork");
const fs = require("fs");

const Application = require("../models/application");
const Resume = require("../models/resume");

const{GoogleGenAI,ThinkingLevel} = require("@google/genai");
const resume = require("../models/resume");
const ai = new GoogleGenAI({
    apiKey:"AIzaSyCAUvoYZtG613bpijilVlztqhWXhCWijsw"
})

exports.addApplication = (req,res) => {
    res.render("index");
}

exports.postApplication = (req,res) => {
    const company = req.body.company;
    const role = req.body.role;
    const status = req.body.status;
    const appliedDate = req.body.appliedDate;
    const app = new Application({
        userId:req.user.id,
        company:company,
        role:role,
        status:status,
        appliedDate:appliedDate
    });
    app.save()
    .then(result => {
        console.log(result);
        res.redirect('/applications');
    })
    .catch(err => {
        console.log(err);
    })
}

exports.getApplication = (req,res) => {
    Application.find({ userId: req.user.id })
    .then(data => {
        res.render("applications",{applications:data})
    })
}

exports.getApplicationById = (req, res) => {
  Application.findById(req.params.id)
    .then(app => {
      res.render('application-edit', { app:app });
    });
}

exports.editApplication = (req,res) => {
    const { id, company, role, status } = req.body;
    const appliedDate = new Date(req.body.appliedDate);
    Application.updateOne({_id:id,userId:req.user.id},{
        company:company,
        role:role,
        status:status,
        appliedDate:appliedDate
    })
    .then(() => {
        return Application.find({userId:req.user.id});
    })
    .then(applications => {
        res.render("applications",{applications:applications});
    })
    .catch(err => {
        console.log(err);
    })
}

exports.deleteApplication = (req,res) => {
    const id = req.params.id;
    Application.deleteOne({_id:id,userId:req.user.id})
    .then(() => {
        res.redirect("/applications");
    })
    .catch(err => {
        console.log(err);
    })
}

exports.getResume = (req,res) => {
    res.render("resume");
}

exports.postResume = async(req,res) => {
    const {question} = req.body;
    const path = req.file.path;
    const dataBuffer = fs.readFileSync(path);

    const pdfData = await pdfParse(dataBuffer);
    const extractedText = pdfData.text;
    const limitedText = extractedText.slice(0,8000);

    const prompt = `
    Analyze this resume and return ONLY valid JSON:

    {
    "score": number (out of 100),
    "skills": [],
    "missingSkills": [],
    "suggestions": [],
    "jobRoles": [],
    "companies": [],
    "answer":string
    }
    User Question:
    ${question}

    Resume:
    ${limitedText}
    `;

    const response = await ai.models.generateContent({
        model:"gemini-3.5-flash",
        contents:prompt,
        config:{
            thinkingConfig:{
                thinkingLevel:ThinkingLevel.HIGH
            },
            systemInstruction:"You are a strict ATS system and career advisor",
            temperature:0.2
        }
    })

   let resultText = response.text;

    // 🔥 Remove ```json ``` if present
    resultText = resultText
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

    let parsed;

    try {
        parsed = JSON.parse(resultText);
    } catch (err) {
        console.log("Parsing failed:", resultText);
        parsed = {
            score: "N/A",
            skills: [],
            missingSkills: [],
            suggestions: [],
            jobRoles: [],
            companies: [],
            answer:"Could not analyze Resume Properly"
        };
    }

    const resumeResult = new Resume({
        userId: req.user.id,
        question,
        data: parsed
    })
    await resumeResult.save();
    res.render("resume-result",{data:parsed})
}