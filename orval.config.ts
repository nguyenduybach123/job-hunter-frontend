import axios from 'axios'
import { defineConfig } from 'orval'
import baseConfig from './src/configs/base'

const orvalConfig = async () => {
  // Fetch the Swagger/OpenAPI specifications
  const coreSwagger = await axios.get(baseConfig.backendCoreSwaggerJson)

  return defineConfig({
    'job-hunter-be': {
      input: {
        target: coreSwagger.data
      },
      output: {
        mode: 'tags',
        target: 'src/api/endpoints',
        schemas: 'src/api/models',
        client: 'react-query',
        override: {
          query: { useQuery: true, useInfinite: true, useInfiniteQueryParam: 'page' },
          mutator: {
            path: 'src/api/mutator/core-instance.ts',
            name: 'coreInstance'
          }
        }
      }
    }
  })
}

export default orvalConfig
