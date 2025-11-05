import Server from './server.js'

import config from './config.js'
import CnxMongoDB from './modelo/DBMongo.js'

try {
    if(config.MODO_PERSISTENCIA == 'MONGODB') {
        await CnxMongoDB.conectar()
    }

    const server = new Server(config.PORT)
    server.start()
}
catch(error) {
    console.log(`Error en conexión de base de datos: ${error.message}`)
}        
