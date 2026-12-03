const express = require('express');
const path = require('path');
const fs = require("fs");
const axios = require('axios');
require('dotenv').config();
const app = express();
const PORT = process.env.FRONTEND_PORT || 3000;
const indexPath  = path.resolve(__dirname, '..', 'build', 'index.html');

const extractPath = (str, prefixPath) => {
    /* eslint-disable */
    const regexPattern = new RegExp(`\/${prefixPath}\/(.+)`);
    const match = str.match(regexPattern);
    if (match) {
        const matched = match[1];
        return matched;
    } else {
        return str;
    }
}


app.use(express.static(
    path.resolve(__dirname, '..', 'build'),
    { maxAge: '30d' },
));



// Add meta for page
app.get('*',  (req, res, next) => {
    fs.readFile(indexPath, 'utf8', async (err, htmlData) => {
    
        // set the default metadata for site
        let pageData = {};
        
        if (err) {
            console.error('Error during file reading', err);
            return res.status(404).end()
        }
        const prefixPath = 'ourstory';
        const isPulbicPagePath = req.path.startsWith(`/${prefixPath}/`);
        
        if (isPulbicPagePath) {
            console.log('public path');
            const data = {
                path: extractPath(req.path, prefixPath)
            };
            try {
                const response = await axios.post('page-builder/pages/public-from-path',
                    data,
                    {
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        baseURL: process.env.REACT_APP_BACKEND_DOMAIN + 'api/'
                    }
                );
                
                let responseData = response.data;
                if(responseData.code === 200) {
                    pageData = responseData.data.page;
                }
    
               
            } catch (error) {
                console.error('Error during POST request', error);
            }
        }
    
        const defaultThumbnail = `https://khan-web-prod.s3.ap-southeast-1.amazonaws.com/static/Cover-Lets-Celebrate.png`;
        const ogDescription = pageData.description ? `<meta name="og:description" content=${pageData.description}/>` : `<meta name="og:description" content="Let's Celebrate - Chạm đến trái tim bằng sự sáng tạo"/>`;
        const description = pageData.description ? `<meta name="description" content=${pageData.description}/>` : `<meta name="description" content="Let's Celebrate - Chạm đến trái tim bằng sự sáng tạo"/>`;
        const ogThumbnail = pageData.data ? pageData.data.thumbnail.url : defaultThumbnail;
        const ogTitle = pageData.name ? `<meta name="og:title" content="${pageData.name} | Let's Celebrate"/>` : `<meta name="og:title" content="Let's Celebrate"/>`;
        // console.log(ogDescription, ogThumbnail);
        htmlData = htmlData.replace(
            "<title>Let's Celebrate</title>",
            pageData.name ? `<title>${pageData.name} | Let's Celebrate</title>` : `<title> Let's Celebrate </title>`
            )
            .replace(`<meta name="og:title" content="Let's Celebrate"/>`, ogTitle)
            .replace(`<meta name="og:description" content="Let's Celebrate - Chạm đến trái tim bằng sự sáng tạo"/>`, ogDescription)
            .replace(`<meta name="description" content="Let's Celebrate - Chạm đến trái tim bằng sự sáng tạo"/>`, description)
            .replace('__META_OG_IMAGE__', ogThumbnail);
        
        // console.log(htmlData);
        return res.send(htmlData);
    });
});


// listening...
app.listen(PORT, (error) => {
    if (error) {
        return console.log('Error during app startup', error);
    }
    console.log("listening on " + PORT + "...");
});