

export const api = (req, res) => {
    res.send("hi")
}

export const postData = (req, res) => {
    const data = req.body
    if(!data) {
        res.status(404).json({
            message : "invalid data"
        })
    }

    console.log(data)
}