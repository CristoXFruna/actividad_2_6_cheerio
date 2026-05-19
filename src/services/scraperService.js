const axios = require('axios');
const cheerio = require('cheerio');

class ScraperService {
    async scrapeData() {
        
        const url = 'https://news.ycombinator.com/'; 
        
        try {
            
            const { data: html } = await axios.get(url);
            
            
            const $ = cheerio.load(html);
            const results = [];

          
            $('.athing').slice(0, 10).each((index, element) => {
                const title = $(element).find('.titleline > a').text().trim();
                const link = $(element).find('.titleline > a').attr('href');
                const id = $(element).attr('id'); 

                if (title && link) {
                    results.push({
                        rank: index + 1,
                        title,
                        link,
                        id
                    });
                }
            });

            return results;
        } catch (error) {
            throw new Error('Error al obtener o procesar los datos de la fuente externa.');
        }
    }
}

module.exports = new ScraperService();