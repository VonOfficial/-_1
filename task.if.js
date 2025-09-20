const role = 'admin'
const permissions = ['read']

switch (role) {
    case 'admin':
    permissions.push('execute')

    case 'user':
    permissions.push('write')
}

console.log(permissions)
