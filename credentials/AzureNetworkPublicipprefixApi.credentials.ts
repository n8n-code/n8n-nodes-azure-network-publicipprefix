import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureNetworkPublicipprefixApi implements ICredentialType {
        name = 'N8nDevAzureNetworkPublicipprefixApi';

        displayName = 'Azure Network Publicipprefix API';

        icon: Icon = { light: 'file:../nodes/AzureNetworkPublicipprefix/azure-network-publicipprefix.png', dark: 'file:../nodes/AzureNetworkPublicipprefix/azure-network-publicipprefix.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Network Publicipprefix API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
