function updatePageVisitCount() {
    let count = localStorage.getItem('pageVisitCount');
    count = count ? parseInt(count) + 1 : 1;
    localStorage.setItem('pageVisitCount', count);
}

window.addEventListener('load', () => {
    updatePageVisitCount();
});

function getPageVisitCount() {
    let count = localStorage.getItem('pageVisitCount');
    count = count ? parseInt(count) : 1;
    return count;
}

function showVisitCount() {
    const count = getPageVisitCount();
    alert(`Visits: ${count}`);
}

const IMAGE_URLS = [
    'https://avatars.mds.yandex.net/i?id=5b640950f27db41aeae5e329f7a6c8af_l-4078438-images-thumbs&n=13',
    'https://avatars.mds.yandex.net/i?id=9fe0c62ca58f14cbc957f1d2189c26eb_l-5451156-images-thumbs&n=13',
    'https://avatars.mds.yandex.net/i?id=d174dfdf2bcf18cefe50ac6b000f9864_l-4283505-images-thumbs&n=13',
    'https://avatars.mds.yandex.net/i?id=c81640ca53a5103b7e4ba86eb6ffc9c4ff4ea9e0-5314093-images-thumbs&n=13'
];

function loadImage(url) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = () => reject(new Error('Failed to load'));
        img.src = url;
    });
}

async function asyncloadImagesOrdered(urls) {
    const container = document.getElementById('images-container');
    container.innerHTML = '';
    for (const url of urls) {
        try {
            const img = await loadImage(url);
            img.width = 300;
            img.height = 300;
            container.appendChild(img);
        } catch (error) {
            const p = document.createElement('p');
            p.textContent = "Can't load image";
            container.appendChild(p);
        }
    }
}

async function asyncloadImagesUnordered(urls) {
    const container = document.getElementById('images-container');
    container.innerHTML = '';
    const promises = urls.map(url =>
        loadImage(url)
            .then(img => {
                img.width = 300;
                img.height = 300;
                return { success: true, element: img };
            })
            .catch(() => ({ success: false }))
    );

    const results = await Promise.all(promises);

    results.forEach(result => {
        if (result.success) {
            container.appendChild(result.element);
        } else {
            const p = document.createElement('p');
            p.textContent = "Can't load image";
            container.appendChild(p);
        }
    });
}

function loadImagesOrdered(urls) {
    const container = document.getElementById('images-container');
    container.innerHTML = '';
    let promiseChain = Promise.resolve();

    urls.forEach(function(url) {
        promiseChain = promiseChain.then(function() {
            return loadImage(url);
        }).then(function(img) {
            img.width = 300;
            img.height = 300;
            container.appendChild(img);
        }).catch(function(error) {
            const p = document.createElement('p');
            p.textContent = "Can't load image";
            container.appendChild(p);
        });
    });
}

function loadImagesUnordered(urls) {
    const container = document.getElementById('images-container');
    container.innerHTML = '';
    const promises = urls.map(function(url) {
        return loadImage(url)
            .then(function(img) {
                img.width = 300;
                img.height = 300;
                return { success: true, element: img };
            })
            .catch(function() {
                return { success: false };
            });
    });

    Promise.all(promises).then(function(results) {
        results.forEach(function(result) {
            if (result.success) {
                container.appendChild(result.element);
            } else {
                const p = document.createElement('p');
                p.textContent = "Can't load image";
                container.appendChild(p);
            }
        });
    });
}

async function checkIPsInteractive() {
    const ips = [];
    for (let i = 0; i < 5; i++) {
        const ip = prompt(`IP #${i + 1}:`, '');
        if (ip && ip.trim()) ips.push(ip.trim());
    }
    const testIps = ips.length > 0 ? ips : ['8.8.8.8', '1.1.1.1', '77.88.8.8', '203.0.113.1', '185.219.159.20'];
    alert(`Checking...`);
    try {
        const isAllowed = await checkCountriesForIPs(testIps);
        alert(isAllowed ? 'Welcome!' : 'Not available');
    } catch (error) {
        alert('Error');
    }
}

async function checkCountriesForIPs(ips) {
    const restrictedCountries = [
        'Russia', 'Belarus', 'Afghanistan',
        'China', 'Venezuela', 'Iran'
    ];
    for (const ip of ips) {
        try {
            const response = await fetch(`https://json.geoiplookup.io/${ip}`);
            const data = await response.json();
            const country = data.country_name;

            const isRestricted = restrictedCountries.some(restricted =>
                country.toLowerCase().includes(restricted.toLowerCase())
            );

            if (isRestricted) {
                return false;
            }
        } catch (error) {
            console.warn(`IP check error: ${ip}`);
        }
    }
    return true;
}

class User {
    #name;
    #age;
    #tel;
    constructor(name, age) {
        this.#name = name;
        this.age = age;
        this.#tel = null;
    }

    hello() {
        const message = `Hi! My name is ${this.#name}. And I am ${this.#age} years old.`;
        console.log(message);
        return message;
    }

    get tel() {
        return this.#tel;
    }
    set tel(value) {
        if (/^\+7\d{10}$/.test(value)) {
            this.#tel = value;
        } else {
            throw new Error('Invalid phone format');
        }
    }

    get age() {
        return this.#age;
    }
    set age(value) {
        if (Number.isInteger(value) && value >= 1 && value <= 100) {
           this.#age = value;
        } else {
            throw new Error('Age must be 1-100');
        }
    }

    get name() {
        return this.#name;
    }
}

function UserFunction(name, age) {
    let _name = name;
    let _age = age;
    let _tel = null;
    this.hello = function() {
        const message = `Hi! My name is ${_name}. And I am ${_age} years old.`;
        console.log(message);
        return message;
    };

    Object.defineProperty(this, 'tel', {
        get: function() { return _tel; },
        set: function(value) {
            if (/^\+7\d{10}$/.test(value)) {
                _tel = value;
            } else {
                throw new Error('Invalid phone format');
            }
        },
        enumerable: true
    });

    Object.defineProperty(this, 'age', {
        get: function() { return _age; },
        set: function(value) {
            if (Number.isInteger(value) && value >= 0 && value <= 100) {
                _age = value;
            } else {
                throw new Error('Age must be in between 1-100');
            }
        },
        enumerable: true
    });

    Object.defineProperty(this, 'name', {
        get: function() { return _name; },
        enumerable: true
    });
}

class Student extends User {
    #knowledge;
    constructor(name, age) {
        super(name, age);
        this.#knowledge = 0;
    }

    hello() {
        const message = `Hi! My name is ${this.name}. I am ${this.age} years old. And I am a student!`;
        console.log(message);
        return message;
    }

    learn() {
        this.#knowledge++;
        return this.#knowledge;
    }

    get knowledge() {
        return this.#knowledge;
    }
}

function testUserClass() {
    let output = '';
    try {
        const user = new User('John', 25);
        output += user.hello() + ' ';
        user.tel = '+79991234567';
        output += `tel: ${user.tel}\n`;
        try { user.tel = 'not a telephone'; } catch (e) { output += `tel err: ${e.message}\n`; }
        user.age = 67;
        output += `age: ${user.age}\n`;
        try { user.age = 150; } catch (e) { output += `age err: ${e.message}\n`; }
    } catch (error) { output += `Err: ${error.message}\n`; }
    alert(output);
}

function testUserFunction() {
    let output = '';
    try {
        const userFn = new UserFunction('Jane', 22);
        output += userFn.hello() + '\n';
        userFn.tel = '+79001112233';
        output += `tel: ${userFn.tel}\n`;
        userFn.age = 23;
        output += `age: ${userFn.age}\n`;
    } catch (error) { output += `Err: ${error.message}\n`; }
    alert(output);
}

function testStudent() {
    let output = '';
    try {
        const student = new Student('Doe', 19);
        output += student.hello() + ' ';
        output += `knowledge: ${student.knowledge}\n`;
        student.learn(); student.learn(); student.learn();
        output += `knowledge: ${student.knowledge}\n`;
	    student.knowledge = 0;
        output += `knowledge protected: ${student.knowledge}\n`;
    } catch (error) { output += `Err: ${error.message}\n`; }
    alert(output);
}

const originalArrayReverse = Array.prototype.reverse;
Array.prototype.reverse = function() {
    return this.concat(this);
};

function testArrayReverse() {
    const arr = [1, 2, 3, 4, 5];
    const result = arr.reverse();
    alert(`[${result}]`);
}