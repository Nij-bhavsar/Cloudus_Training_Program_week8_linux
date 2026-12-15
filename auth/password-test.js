const bcrypt = require('bcrypt');

async function testPassword() {

    const password = 'nij123456';

    // Generate password hash
    const hash1 = await bcrypt.hash(password, 10);

    // Generate another hash using the same password
    const hash2 = await bcrypt.hash(password, 10);

    console.log("Original Password:", password);

    console.log("\nFirst Hash:");
    console.log(hash1);

    console.log("\nSecond Hash:");
    console.log(hash2);

    // Check correct password
    const correctPassword = await bcrypt.compare(
        'nij123456',
        hash1
    );

    // Check wrong password
    const wrongPassword = await bcrypt.compare(
        'wrongpassword',
        hash1
    );

    console.log("\nCorrect Password Result:", correctPassword);
    console.log("Wrong Password Result:", wrongPassword);

    console.log("\nAre both hashes different?", hash1 !== hash2);
}

testPassword();