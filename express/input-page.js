const inputPage = (req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.write('<h1>Input Page</h1>');
    res.write('<form action="/contact-us" method="POST">');
    res.write('<input type="text" name="name" placeholder="Enter your name"><br>');
    res.write('<input type="email" name="email" placeholder="Enter your email"><br>');
    res.write('<input type="submit" value="Submit">');
}
export default inputPage;