const bedrock = require('bedrock-protocol')

const HOST = 'ALAMAT_BDS' // ganti: alamat yang dipakai join dari Bedrock
const PORT = 19132        // ganti kalau port BDS bukan 19132
const NAME = 'AFKBot'

function start() {
  const client = bedrock.createClient({
    host: HOST,
    port: PORT,
    username: NAME,
    offline: true,
    useNativeRaknet: false
  })

  let timer
  client.on('spawn', () => {
    console.log('bot masuk')
    timer = setInterval(() => {
      try {
        client.queue('animate', {
          action_id: 'swing_arm',
          runtime_entity_id: client.entityId
        })
      } catch (e) {
        console.log('gagal ayun:', e.message)
      }
    }, 30000)
  })

  client.on('error', e => console.log('error:', e.message))
  client.on('close', () => {
    clearInterval(timer)
    console.log('putus, reconnect 15 detik lagi')
    setTimeout(start, 15000)
  })
}

start()
