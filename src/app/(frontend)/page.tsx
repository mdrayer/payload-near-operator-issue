import { getPayload } from 'payload'
import React from 'react'

import config from '@/payload.config'
import './styles.css'

const KM = 20
const ARLINGTON_COORDS = {
  lat: 38.88101,
  lng: -77.10428,
}

export default async function HomePage() {
  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })

  const longitude = ARLINGTON_COORDS.lng
  const latitude = ARLINGTON_COORDS.lat
  const meters = KM * 1000

  // near query value is expected in a CSV format: 'longitude,latitude,maxDistance,minDistance'
  const near = `${longitude},${latitude},${meters},0`

  // This query which uses the near operator on a field within the locations collection works fine.
  const locations = await payload.find({
    collection: 'locations',
    where: {
      ['address.coordinates']: { near },
    },
  })

  // However, this one which attempts to query the same field but from
  // a relationship field via the stores collection produces an error.
  const stores = await payload.find({
    collection: 'stores',
    where: {
      ['location.address.coordinates']: { near },
    },
  })

  return (
    <div className="home">
      <div className="content">
        <h1>TEST APP</h1>
        <h2>Locations within {KM} KM of Arlington, VA</h2>
        <ul>
          {locations.docs.map((d) => (
            <li key={d.id}>{d.title}</li>
          ))}
        </ul>
        <h2>Stores within {KM} KM of Arlington, VA</h2>
        <ul>
          {stores.docs.map((d) => (
            <li key={d.id}>{d.title}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
