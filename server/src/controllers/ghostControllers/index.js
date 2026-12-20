import GhostContentAPI from '@tryghost/content-api';

// Initialize Ghost Content API
const ghost = new GhostContentAPI({
    url: process.env.GHOST_API_URL, // Replace with your Ghost CMS URL
    key: process.env.CONTENT_API_KEY, // Replace with your Content API Key
    version: 'v5.0' // Use the correct version of your Ghost API
});

// Controller to fetch 'About' group articles
export async function getAboutPostsController(req, res) {
    try {
        // Fetch articles tagged with 'About' or related to 'About'
        const articles = await ghost.posts.browse({
            filter: 'tag:about', // Adjust the filter to match your grouping criteria
            limit: 'all',
            include: 'tags,authors'
        });

        // Send filtered articles as JSON response
        res.status(200).json({
            success: true,
            data: articles
        });
    } catch (error) {
        console.error('Error fetching About group articles:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch About group articles',
            error: error.message
        });
    }
}

// Controller to fetch a specific 'About' article by ID
export async function getAboutPostById(req, res) {
    const id = req.params.id;

    try {
        // Fetch the article by ID
        const article = await ghost.posts.read({ id }, { include: 'tags,authors' });

        // Send the article as JSON response
        res.status(200).json({
            success: true,
            data: article
        });
    } catch (error) {
        console.error(`Error fetching 'About' article with ID: ${id}`, error.message);
        res.status(500).json({
            success: false,
            message: `Failed to fetch 'About' article with ID: ${id}`,
            error: error.message
        });
    }
}

// Controller to fetch a specific 'Precious Moments' article by ID
export async function getPreciousMomentById(req, res) {
    const id = req.params.id;

    try {
        // Fetch the article by ID
        const article = await ghost.posts.read({ id }, { include: 'tags,authors' });

        // Send the article as JSON response
        res.status(200).json({
            success: true,
            data: article
        });
    } catch (error) {
        console.error(`Error fetching 'Precious Moments' article with ID: ${id}`, error.message);
        res.status(500).json({
            success: false,
            message: `Failed to fetch 'Precious Moments' article with ID: ${id}`,
            error: error.message
        });
    }
}



// Controller to fetch 'Precious Moments' group articles
export async function getPreciousMomentsController(req, res) {
    try {
        // Fetch articles tagged with 'Precious Moments' or related to 'Precious Moments'
        const articles = await ghost.posts.browse({
            filter: 'tag:precious-moments', // Adjust the filter to match your grouping criteria
            limit: 'all', // Fetch all articles
            include: 'tags,authors' // Include tags and authors for detailed data
        });

        // Send filtered articles as JSON response
        res.status(200).json({
            success: true,
            data: articles
        });
    } catch (error) {
        console.error('Error fetching Precious Moments group articles:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch Precious Moments group articles',
            error: error.message
        });
    }
}




// Controller to fetch 'Forum' group articles
export async function getForumArticlesController(req, res) {
    try {
        // Fetch articles tagged with 'Forum' or related to 'Forum'
        const articles = await ghost.posts.browse({
            filter: 'tag:forum', // Adjust the filter to match your grouping criteria
            limit: 'all', // Fetch all articles
            include: 'tags,authors' // Include tags and authors for detailed data
        });

        // Send filtered articles as JSON response
        res.status(200).json({
            success: true,
            data: articles
        });
    } catch (error) {
        console.error('Error fetching Forum group articles:', error.message);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch Forum group articles',
            error: error.message
        });
    }
}

// Controller to fetch a specific 'Forum' article by ID
export async function getForumArticleById(req, res) {
    const id = req.params.id;

    try {
        // Fetch the article by ID
        const article = await ghost.posts.read({ id }, { include: 'tags,authors' });

        // Send the article as JSON response
        res.status(200).json({
            success: true,
            data: article
        });
    } catch (error) {
        console.error(`Error fetching 'Forum' article with ID: ${id}`, error.message);
        res.status(500).json({
            success: false,
            message: `Failed to fetch 'Forum' article with ID: ${id}`,
            error: error.message
        });
    }
}





// Controller to fetch 'Events' group articles
export async function getEventsController(req, res) {
    try {
        // Fetch articles tagged with 'events'
        const articles = await ghost.posts.browse({
            filter: 'tag:events', // Adjust the filter as needed
            limit: 'all',         // Fetch all articles
            include: 'tags,authors' // Include tags and authors for detailed data
        });

        // Send filtered articles as JSON response
        res.status(200).json({
            success: true,
            data: articles
        });
    } catch (error) {
        console.error('Error fetching events group articles:', error.message);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch events group articles',
            error: error.message
        });
    }
}

// Controller to fetch a specific 'Events' article by ID
export async function getEventById(req, res) {
    const id = req.params.id;

    try {
        // Fetch the article by ID
        const article = await ghost.posts.read({ id }, { include: 'tags,authors' });

        // Send the article as JSON response
        res.status(200).json({
            success: true,
            data: article
        });
    } catch (error) {
        console.error(`Error fetching event article with ID: ${id}`, error.message);
        res.status(500).json({
            success: false,
            message: `Failed to fetch event article with ID: ${id}`,
            error: error.message
        });
    }
}
