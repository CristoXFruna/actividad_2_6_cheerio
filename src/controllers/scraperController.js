const scraperService = require('../services/scraperService');

class ScraperController {
    async getScrapedData(req, res) {
        try {
            const data = await scraperService.scrapeData();
            

            if (!data || data.length === 0) {
                return res.status(404).json({
                    status: 'error',
                    message: 'No se encontraron datos disponibles.'
                });
            }

            return res.status(200).json({
                status: 'success',
                count: data.length,
                data: data
            });

        } catch (error) {

            return res.status(500).json({
                status: 'error',
                message: error.message || 'Error interno en el servidor.'
            });
        }
    }
}

module.exports = new ScraperController();