targetScope = 'subscription'

@description('Short workload name used in Azure resource names, such as dentalweb.')
@minLength(1)
@maxLength(30)
param workload string

@description('Deployment environment used in Azure resource names.')
param environment string = 'prod'

@description('Instance identifier used in Azure resource names.')
param instance string = '001'

@description('Azure region that supports Static Web Apps.')
param location string = 'eastus2'

var nameSuffix = '${workload}-${environment}-${instance}'

resource resourceGroup 'Microsoft.Resources/resourceGroups@2022-09-01' = {
  name: 'rg-${nameSuffix}'
  location: location
}

module staticWebApp 'static-web-app.bicep' = {
  name: 'stapp-${nameSuffix}'
  scope: resourceGroup
  params: {
    name: 'stapp-${nameSuffix}'
    location: location
  }
}

output resourceGroupName string = resourceGroup.name
output staticWebAppName string = staticWebApp.outputs.name
output siteUrl string = staticWebApp.outputs.siteUrl
