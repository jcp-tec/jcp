undef $/; $_=<STDIN>;
s/<!--.*?-->//gs; s/<script.*?<\/script>//gs; s/<style.*?<\/style>//gs;
my @attrs; while(/<html[^>]*lang="([^"]*)"/g){push @attrs,"LANG=$1"}
while(/<(?:title)>(.*?)<\/title>/gs){push @attrs,"TITLE=$1"}
while(/<meta name="description" content="([^"]*)"/g){push @attrs,"DESC=$1"}
s/<[^>]+>/\n/g; s/[ \t]+/ /g; s/\n\s*\n+/\n/g; s/^\s+//mg; s/\s+$//mg;
print join("\n",@attrs),"\n",$_;
