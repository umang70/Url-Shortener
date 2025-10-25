const { nanoid } = require('nanoid');
const URL=require('../models/url')
async function handleGenerateNewShortURL(req, res) {
    try {
        const body = req.body;
        
        // Validate URL
        if (!body.redirectURL) {
            return res.status(400).json({
                success: false,
                error: 'URL is required'
            });
        }

        // Generate short URL
        const shortID = nanoid(8);
        const entry = await URL.create({
            shortId: shortID,
            redirectURL: body.redirectURL,
            visitHistory: [],
        });

        // Return success response
        // return res.status(201).json({
            
        //     shortId: shortID
            
        // });
        return res.render("home",{
           id: shortID

        })

    } catch (error) {
        console.error('Error:', error);
        return res.status(500).json({
            success: false,
            error: 'Internal server error'
        });
    }
}
 async function handleShorterId(req, res) {
  try {
    const shortId = req.params.shortId;

    const entry = await URL.findOneAndUpdate(
      { shortId },
      {
        $push: {
          visitHistory: { timestamp: Date.now() },
        },
      },
      { new: true } // returns updated document
    );

    if (!entry) {
      return res.status(404).json({ error: 'Short URL not found' });
    }

    res.redirect(entry.redirectURL);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};




//
async function handleGetAnalytics(req,res){
    const shortId=req.params.shortId;
   const result= await URL.findOne({shortId })
   return res.json({totalClicks:result.visitHistory.length,
    analytics:result.visitHistory,

   })

}

module.exports={
    handleGenerateNewShortURL,
    handleGetAnalytics,
    handleShorterId

}