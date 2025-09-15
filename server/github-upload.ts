import { Octokit } from '@octokit/rest';

let connectionSettings: any;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token;
  }
  
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=github',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  const accessToken = connectionSettings?.settings?.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error('GitHub not connected');
  }
  return accessToken;
}

// WARNING: Never cache this client.
// Access tokens expire, so a new client must be created each time.
// Always call this function again to get a fresh client.
export async function getUncachableGitHubClient() {
  const accessToken = await getAccessToken();
  return new Octokit({ auth: accessToken });
}

export async function createGitHubRepository() {
  try {
    const octokit = await getUncachableGitHubClient();
    
    // Get authenticated user
    const { data: user } = await octokit.rest.users.getAuthenticated();
    console.log(`Authenticated as: ${user.login}`);
    
    // Create repository
    const repoName = 'whatsapp-bot-dashboard';
    const { data: repo } = await octokit.rest.repos.createForAuthenticatedUser({
      name: repoName,
      description: 'A full-stack WhatsApp bot application with React frontend and Express backend for monitoring and managing WhatsApp bot operations.',
      private: false,
      auto_init: false
    });
    
    console.log(`Repository created successfully: ${repo.html_url}`);
    console.log(`Clone URL: ${repo.clone_url}`);
    console.log(`SSH URL: ${repo.ssh_url}`);
    
    return {
      success: true,
      repository: repo,
      user: user
    };
    
  } catch (error) {
    console.error('Error creating repository:', error);
    
    if (error instanceof Error && error.message.includes('name already exists')) {
      console.log('Repository already exists. Fetching existing repository...');
      try {
        const octokit = await getUncachableGitHubClient();
        const { data: user } = await octokit.rest.users.getAuthenticated();
        const { data: repo } = await octokit.rest.repos.get({
          owner: user.login,
          repo: 'whatsapp-bot-dashboard'
        });
        
        return {
          success: true,
          repository: repo,
          user: user,
          existing: true
        };
      } catch (fetchError) {
        console.error('Error fetching existing repository:', fetchError);
        return { success: false, error: fetchError };
      }
    }
    
    return { success: false, error };
  }
}

// Run the function when this file is executed directly
createGitHubRepository()
  .then(result => {
    if (result.success) {
      console.log('Repository setup completed successfully!');
      if (result.existing) {
        console.log('Using existing repository.');
      }
      console.log(`Repository URL: ${result.repository.html_url}`);
      console.log(`Clone URL: ${result.repository.clone_url}`);
    } else {
      console.error('Failed to setup repository:', result.error);
      process.exit(1);
    }
  })
  .catch(error => {
    console.error('Unexpected error:', error);
    process.exit(1);
  });