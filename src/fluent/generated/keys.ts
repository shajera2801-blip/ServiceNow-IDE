import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '4c29771ec66d4567a2147d311b64e20c'
                    }
                    br0: {
                        table: 'sys_script'
                        id: 'a4ebbf4abdbe442d918eacf52a39f6b5'
                    }
                    cs0: {
                        table: 'sys_script_client'
                        id: 'ef1371742fc74cca8dce3e5103aa7d8c'
                    }
                    'lodash.snakecase@4.1.1/index.js': {
                        table: 'sys_module'
                        id: 'cd32c060a29e4021bdcf2f5b856d3a94'
                    }
                    'lodash.snakecase@4.1.1/package.json': {
                        table: 'sys_module'
                        id: 'e5ae9a9b34e34e0796f63a1f83246487'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: 'e14f845773ef42c9867fde7bd308888b'
                    }
                    src_server_script_ts: {
                        table: 'sys_module'
                        id: 'e6157da875c74a9b8b64277c022f6423'
                    }
                }
            }
        }
    }
}
