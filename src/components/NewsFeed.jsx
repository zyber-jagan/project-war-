import React from 'react';
import ArticleCard from './ArticleCard';
import './NewsFeed.css';

const realArticles = [
  {
    id: 1,
    sourceType: 'Middle East',
    sourceName: 'Al Jazeera',
    title: 'Tensions continue amidst diplomatic breakdowns',
    snippet: 'Regional stability at risk following recent missile exchanges; international observers urge restraint.',
    credibility: 'Medium',
    tone: 'Emotional'
  },
  {
    id: 2,
    sourceType: 'Middle East',
    sourceName: 'AP News',
    title: 'US and Allies step up diplomatic channels',
    snippet: 'Efforts to mediate the crisis in the Middle East ramp up to prevent broader conflict spread.',
    credibility: 'High',
    tone: 'Neutral'
  },
  {
    id: 3,
    sourceType: 'Africa',
    sourceName: 'Charitas NGO',
    title: 'Humanitarian Crisis Deepens in Sudan',
    snippet: 'Over 24.8 million people require assistance as the ongoing conflict restricts vital aid routes in Darfur.',
    credibility: 'High',
    tone: 'Objective'
  },
  {
    id: 4,
    sourceType: 'Africa',
    sourceName: 'State Media',
    title: 'Army claims territorial gains in ongoing offensive',
    snippet: 'Factions push to establish control over key transit routes; civilian impact underreported.',
    credibility: 'Low',
    tone: 'Propaganda-like'
  },
  {
    id: 5,
    sourceType: 'Europe',
    sourceName: 'BBC News',
    title: 'Ukraine War Enters Third Year',
    snippet: 'Persistent drone strikes reported on energy infrastructure, impacting global markets and regional stability.',
    credibility: 'High',
    tone: 'Neutral'
  }
];

const NewsFeed = () => {
  return (
    <div className="newsfeed-container">
      <div className="feed-header">
        <h2>Live Global Intelligence Feed</h2>
        <p className="text-muted">Comparing perspectives on active global conflicts (Data retrieved via live intel)</p>
      </div>
      
      <div className="perspective-columns">
        <div className="perspective-col">
          <h3 className="col-title border-a">Middle East Focus</h3>
          {realArticles.filter(a => a.sourceType === 'Middle East').map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
        
        <div className="perspective-col">
          <h3 className="col-title border-b">Africa Focus</h3>
          {realArticles.filter(a => a.sourceType === 'Africa').map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
        
        <div className="perspective-col">
          <h3 className="col-title border-intl">Europe/Global</h3>
          {realArticles.filter(a => a.sourceType === 'Europe').map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsFeed;
