const app = require("express")();
const supertest = require("supertest");
const request = supertest(app);


app.get("/", function (req, res) {
    res.status(200).send("practise with kubernetes");
});

app.get("/health", function (req, res) {
    res.status(200).json({ status: "ok" });
});


describe("GET /", function () {
    it("should return 200 OK", function (done) {
        request
            .get("/")
            .expect(200)
            .end(function (err, res) {
                if (err) return done(err);
                done();
            });
    });
});


describe("GET /health", function () {
    it("should return 200 OK", function (done) {
        request
            .get("/health")
            .expect(200)
            .end(function (err, res) {
                if (err) return done(err);
                done();
            });
    });

    it("should return JSON with status ok", function (done) {
        request
            .get("/health")
            .expect("Content-Type", /json/)
            .expect(200)
            .end(function (err, res) {
                if (err) return done(err);
                if (res.body.status !== "ok") {
                    return done(new Error("Expected status to be ok"));
                }
                done();
            });
    });
});