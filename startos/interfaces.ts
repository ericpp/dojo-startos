import { storeJson } from './fileModels/store.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import {
  apiInterfaceId,
  bitcoinNodes,
  uiHostId,
  uiInterfaceId,
  uiPort,
} from './utils'

export const setInterfaces = sdk.setupInterfaces(async ({ effects }) => {
  const apiBasePath =
    (await storeJson
      .read((s) => bitcoinNodes[s.bitcoinNode].apiBasePath)
      .const(effects)) ?? bitcoinNodes.bitcoind.apiBasePath
  const uiMulti = sdk.MultiHost.of(effects, uiHostId)
  const uiMultiOrigin = await uiMulti.bindPort(uiPort, { protocol: 'http' })

  const ui = sdk.createInterface(effects, {
    name: i18n('Maintenance Tool'),
    id: uiInterfaceId,
    description: i18n("Dojo's admin interface, for managing your Dojo"),
    type: 'ui',
    masked: false,
    schemeOverride: null,
    username: null,
    path: '/admin/',
    query: {},
  })

  const api = sdk.createInterface(effects, {
    name: i18n('Wallet API'),
    id: apiInterfaceId,
    description: i18n('The endpoint wallets pair to and query'),
    type: 'api',
    masked: false,
    schemeOverride: null,
    username: null,
    path: `${apiBasePath}/`,
    query: {},
  })

  return [await uiMultiOrigin.export([ui, api])]
})
