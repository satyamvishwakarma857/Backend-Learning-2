const contactus = (req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.write('<h1>Contact Us</h1>');
    res.write('<a href="/contact-us">Contact Us</a>');
    res.end();  
}

export default contactus;