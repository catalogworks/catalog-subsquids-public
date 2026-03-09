import * as p from '@subsquid/evm-codec'
import { event, fun, viewFun, indexed, ContractBase } from '@subsquid/evm-abi'
import type { EventParams as EParams, FunctionArguments, FunctionReturn } from '@subsquid/evm-abi'

export const events = {
    CRContractCreated: event("0x6d62b39e426abb6f2885c89d768f57172040a146f336fbbd5242e869ebc40f2e", "CRContractCreated(address,address)", {"_contractAddress": indexed(p.address), "_creator": indexed(p.address)}),
    Initialized: event("0xc7f505b2f371ae2175ee4913f4499e1f2633a7b5936321eed1cdaeb6115181d2", "Initialized(uint64)", {"version": p.uint64}),
    OwnershipTransferred: event("0x8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e0", "OwnershipTransferred(address,address)", {"previousOwner": indexed(p.address), "newOwner": indexed(p.address)}),
    Upgraded: event("0xbc7cd75a20ee27fd9adebab32041f755214dbc6bffa90cc0225b39da2e5c2d3b", "Upgraded(address)", {"implementation": indexed(p.address)}),
}

export const functions = {
    UPGRADE_INTERFACE_VERSION: viewFun("0xad3cb1cc", "UPGRADE_INTERFACE_VERSION()", {}, p.string),
    cr1155Implementation: viewFun("0x3fe81869", "cr1155Implementation()", {}, p.address),
    deployReleaseContractWithCalls: fun("0xcab9d1b3", "deployReleaseContractWithCalls(address,address,string,string,bytes[])", {"_artist": p.address, "_operator": p.address, "_contractURI": p.string, "_name": p.string, "_calls": p.array(p.bytes)}, p.address),
    'deployReleaseContractWithCallsDeterministic(address,address,string,string,bytes,bytes,bytes[])': fun("0x104b7dab", "deployReleaseContractWithCallsDeterministic(address,address,string,string,bytes,bytes,bytes[])", {"_artist": p.address, "_operator": p.address, "_contractURI": p.string, "_name": p.string, "_data": p.bytes, "_signature": p.bytes, "_calls": p.array(p.bytes)}, p.address),
    'deployReleaseContractWithCallsDeterministic(address,address,string,string,bytes[])': fun("0xf1907f29", "deployReleaseContractWithCallsDeterministic(address,address,string,string,bytes[])", {"_artist": p.address, "_operator": p.address, "_contractURI": p.string, "_name": p.string, "_calls": p.array(p.bytes)}, p.address),
    getDeterministicCRAddress: viewFun("0x5b14d6d7", "getDeterministicCRAddress(address,address,address,string,string)", {"_sender": p.address, "_creator": p.address, "_operator": p.address, "_contractURI": p.string, "_name": p.string}, p.address),
    initialize: fun("0xc4d66de8", "initialize(address)", {"_owner": p.address}, ),
    owner: viewFun("0x8da5cb5b", "owner()", {}, p.address),
    proxiableUUID: viewFun("0x52d1902d", "proxiableUUID()", {}, p.bytes32),
    renounceOwnership: fun("0x715018a6", "renounceOwnership()", {}, ),
    transferOwnership: fun("0xf2fde38b", "transferOwnership(address)", {"newOwner": p.address}, ),
    upgradeToAndCall: fun("0x4f1ef286", "upgradeToAndCall(address,bytes)", {"newImplementation": p.address, "data": p.bytes}, ),
    usdcFixedPriceController: viewFun("0xfa7d9522", "usdcFixedPriceController()", {}, p.address),
}

export class Contract extends ContractBase {

    UPGRADE_INTERFACE_VERSION() {
        return this.eth_call(functions.UPGRADE_INTERFACE_VERSION, {})
    }

    cr1155Implementation() {
        return this.eth_call(functions.cr1155Implementation, {})
    }

    getDeterministicCRAddress(_sender: GetDeterministicCRAddressParams["_sender"], _creator: GetDeterministicCRAddressParams["_creator"], _operator: GetDeterministicCRAddressParams["_operator"], _contractURI: GetDeterministicCRAddressParams["_contractURI"], _name: GetDeterministicCRAddressParams["_name"]) {
        return this.eth_call(functions.getDeterministicCRAddress, {_sender, _creator, _operator, _contractURI, _name})
    }

    owner() {
        return this.eth_call(functions.owner, {})
    }

    proxiableUUID() {
        return this.eth_call(functions.proxiableUUID, {})
    }

    usdcFixedPriceController() {
        return this.eth_call(functions.usdcFixedPriceController, {})
    }
}

/// Event types
export type CRContractCreatedEventArgs = EParams<typeof events.CRContractCreated>
export type InitializedEventArgs = EParams<typeof events.Initialized>
export type OwnershipTransferredEventArgs = EParams<typeof events.OwnershipTransferred>
export type UpgradedEventArgs = EParams<typeof events.Upgraded>

/// Function types
export type UPGRADE_INTERFACE_VERSIONParams = FunctionArguments<typeof functions.UPGRADE_INTERFACE_VERSION>
export type UPGRADE_INTERFACE_VERSIONReturn = FunctionReturn<typeof functions.UPGRADE_INTERFACE_VERSION>

export type Cr1155ImplementationParams = FunctionArguments<typeof functions.cr1155Implementation>
export type Cr1155ImplementationReturn = FunctionReturn<typeof functions.cr1155Implementation>

export type DeployReleaseContractWithCallsParams = FunctionArguments<typeof functions.deployReleaseContractWithCalls>
export type DeployReleaseContractWithCallsReturn = FunctionReturn<typeof functions.deployReleaseContractWithCalls>

export type DeployReleaseContractWithCallsDeterministicParams_0 = FunctionArguments<typeof functions['deployReleaseContractWithCallsDeterministic(address,address,string,string,bytes,bytes,bytes[])']>
export type DeployReleaseContractWithCallsDeterministicReturn_0 = FunctionReturn<typeof functions['deployReleaseContractWithCallsDeterministic(address,address,string,string,bytes,bytes,bytes[])']>

export type DeployReleaseContractWithCallsDeterministicParams_1 = FunctionArguments<typeof functions['deployReleaseContractWithCallsDeterministic(address,address,string,string,bytes[])']>
export type DeployReleaseContractWithCallsDeterministicReturn_1 = FunctionReturn<typeof functions['deployReleaseContractWithCallsDeterministic(address,address,string,string,bytes[])']>

export type GetDeterministicCRAddressParams = FunctionArguments<typeof functions.getDeterministicCRAddress>
export type GetDeterministicCRAddressReturn = FunctionReturn<typeof functions.getDeterministicCRAddress>

export type InitializeParams = FunctionArguments<typeof functions.initialize>
export type InitializeReturn = FunctionReturn<typeof functions.initialize>

export type OwnerParams = FunctionArguments<typeof functions.owner>
export type OwnerReturn = FunctionReturn<typeof functions.owner>

export type ProxiableUUIDParams = FunctionArguments<typeof functions.proxiableUUID>
export type ProxiableUUIDReturn = FunctionReturn<typeof functions.proxiableUUID>

export type RenounceOwnershipParams = FunctionArguments<typeof functions.renounceOwnership>
export type RenounceOwnershipReturn = FunctionReturn<typeof functions.renounceOwnership>

export type TransferOwnershipParams = FunctionArguments<typeof functions.transferOwnership>
export type TransferOwnershipReturn = FunctionReturn<typeof functions.transferOwnership>

export type UpgradeToAndCallParams = FunctionArguments<typeof functions.upgradeToAndCall>
export type UpgradeToAndCallReturn = FunctionReturn<typeof functions.upgradeToAndCall>

export type UsdcFixedPriceControllerParams = FunctionArguments<typeof functions.usdcFixedPriceController>
export type UsdcFixedPriceControllerReturn = FunctionReturn<typeof functions.usdcFixedPriceController>

